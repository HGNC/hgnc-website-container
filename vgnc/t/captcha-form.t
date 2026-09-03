#!/usr/bin/env perl
#
# Tests for HGNC::CaptchaForm (VGNC stack) reCAPTCHA Enterprise
# (Create Assessment) verification.
#
# Credentials must come from environment variables; they must never be
# hardcoded in the module source. Ported from hgnc-website-dev-stack
# t/captcha_form.t with VGNC_RECAPTCHA_* env names and VGNC paths.
use strict;
use warnings;
BEGIN {
  # JSON::Tiny is a container-only dependency of the pre-migration
  # module (the Enterprise rewrite drops it for core JSON). Stub it so
  # the behavioural subtests can run against the v2 code.
  unless (eval { require JSON::Tiny; 1 }) {
    package JSON::Tiny;
    use Exporter 'import';
    our @EXPORT_OK = qw(decode_json);
    sub decode_json { return { success => 1 } }
    1;

    package main;
    $INC{'JSON/Tiny.pm'} = 1;
  }
}
use FindBin qw($Bin);
use lib "$Bin/../app/lib/perl5";

use Test::More;
use HTTP::Response;
use JSON;

my $module_file = "$Bin/../app/lib/perl5/HGNC/CaptchaForm.pm";

# A recording LWP::UserAgent subclass so we can observe what the role
# posts to Google without network access. Subclassing keeps the
# role's `isa => 'LWP::UserAgent'` type constraint happy.
{
  package RecordingUA;
  use parent 'LWP::UserAgent';
  sub new {
    my $self = shift->SUPER::new(@_);
    $self->{recording_posts} = [];
    return $self;
  }
  sub post {
    my ( $self, $url, @rest ) = @_;
    push @{ $self->{recording_posts} }, { url => $url, rest => [@rest] };
    return HTTP::Response->new( 200, 'OK', undef,
      '{"tokenProperties":{"valid":true,"action":"feedback"},"riskAnalysis":{"score":0.9}}' );
  }
}

{
  package TestForm;
  use Moose;
  with 'HGNC::CaptchaForm';
  has '+_user_agent' => ( default => sub { RecordingUA->new } );
  no Moose;
}

subtest 'no hardcoded credentials or siteverify endpoint in module source' => sub {
  open my $fh, '<', $module_file or die "cannot read $module_file: $!";
  my $source = do { local $/; <$fh> };
  close $fh;
  unlike $source, qr{google\.com/recaptcha/api/siteverify},
    'obsolete v2 siteverify endpoint must not remain in source';
  unlike $source, qr/'[0-9A-Za-z_-]{20,}'/,
    'no quoted recaptcha-shaped (20+ char) key in source';
};

subtest 'dies when any credential env var is unset' => sub {
  my %full = (
    VGNC_RECAPTCHA_PROJECT_ID => 'test-project',
    VGNC_RECAPTCHA_API_KEY    => 'test-api-key',
    VGNC_RECAPTCHA_SITE_KEY   => 'test-site-key',
  );
  for my $missing (sort keys %full) {
    my %env = %full;
    delete $env{$missing};
    local %ENV = %ENV;
    delete @ENV{qw(VGNC_RECAPTCHA_PROJECT_ID VGNC_RECAPTCHA_API_KEY VGNC_RECAPTCHA_SITE_KEY)};
    $ENV{$_} = $env{$_} for keys %env;
    my $lived = eval { TestForm->new( recaptcha => 'some-token' ); 1 };
    ok !$lived, "construction dies without $missing";
    like $@, qr/$missing/, "error names the missing environment variable ($missing)";
  }
};

subtest 'dies when any credential env var is empty' => sub {
  # docker compose defaults an unset ${VAR} to a blank string, so the
  # empty value is the realistic failure mode.
  for my $empty (qw(VGNC_RECAPTCHA_PROJECT_ID VGNC_RECAPTCHA_API_KEY VGNC_RECAPTCHA_SITE_KEY)) {
    local %ENV = %ENV;
    $ENV{VGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
    $ENV{VGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
    $ENV{VGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
    $ENV{$empty} = '';
    my $lived = eval { TestForm->new( recaptcha => 'some-token' ); 1 };
    ok !$lived, "construction dies with an empty $empty";
    like $@, qr/$empty/, "error names the empty environment variable ($empty)";
  }
};

subtest 'assessment request shape' => sub {
  local %ENV = %ENV;
  $ENV{VGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{VGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{VGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form = TestForm->new( recaptcha => 'some-token' );
  my $ua = $form->_user_agent;
  is scalar @{ $ua->{recording_posts} }, 1, 'one assessment request posted';
  my $post = $ua->{recording_posts}[0];
  is $post->{url},
    'https://recaptchaenterprise.googleapis.com/v1/projects/test-project/assessments?key=test-api-key',
    'posted to the Create Assessment endpoint with the API key';
  my %rest = eval { @{ $post->{rest} } };
  is $rest{'Content-Type'}, 'application/json', 'request is JSON';
  # decode defensively so a non-JSON (v2 form-encoded) body fails this
  # subtest instead of aborting the whole suite
  my $event = eval { JSON->new->utf8->decode( $rest{Content} )->{event} } || {};
  is_deeply $event,
    {
      token          => 'some-token',
      siteKey        => 'test-site-key',
      expectedAction => 'feedback',
    },
    'event carries the token, the env site key and the expected action'
      or diag explain $event;
  # NB: the `errors` attribute has a default (undef) so its has_errors
  # predicate is always true; truthiness of ->errors is the real check
  # (same as VGNC::CaptchaForm::Feedback BUILD).
  ok !$form->errors, 'valid token with matching action records no error';
};

subtest 'invalid token is rejected' => sub {
  no warnings 'once', 'redefine';
  local *RecordingUA::post = sub {
    my ( $self, $url, @rest ) = @_;
    push @{ $self->{recording_posts} }, { url => $url, rest => [@rest] };
    return HTTP::Response->new( 200, 'OK', undef,
      '{"tokenProperties":{"valid":false,"invalidReason":"EXPIRED"},"riskAnalysis":{}}' );
  };
  local %ENV = %ENV;
  $ENV{VGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{VGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{VGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form = TestForm->new( recaptcha => 'some-token' );
  ok $form->errors, 'invalid token records an error';
  like join( "\n", @{ $form->errors || [] } ), qr/^Recaptcha\. Invalid recaptcha response$/,
    'error is reported under the Recaptcha key';
};

subtest 'action mismatch is rejected' => sub {
  no warnings 'once', 'redefine';
  local *RecordingUA::post = sub {
    my ( $self, $url, @rest ) = @_;
    return HTTP::Response->new( 200, 'OK', undef,
      '{"tokenProperties":{"valid":true,"action":"login"},"riskAnalysis":{"score":0.9}}' );
  };
  local %ENV = %ENV;
  $ENV{VGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{VGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{VGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form = TestForm->new( recaptcha => 'some-token' );
  ok $form->errors, 'action mismatch records an error';
  like join( "\n", @{ $form->errors || [] } ), qr/^Recaptcha\. Invalid recaptcha response$/,
    'error is reported under the Recaptcha key';
};

subtest 'missing token is rejected without any request' => sub {
  local %ENV = %ENV;
  $ENV{VGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{VGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{VGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form;
  my $lived = eval { $form = TestForm->new( recaptcha => '' ); 1 };
  ok $lived, 'empty recaptcha does not croak';
  ok $form->errors, 'empty recaptcha records an error';
  like join( "\n", @{ $form->errors || [] } ), qr/^Recaptcha\. Not provided$/;

  my $ua = $form->_user_agent;
  is scalar @{ $ua->{recording_posts} }, 0, 'no assessment request was posted';
};


subtest 'RequestSymbol verifies with the request_symbol action' => sub {
  # VGNC::CaptchaForm::RequestSymbol needs Email::Valid and
  # HGNC::Mailer, which only exist in the container image; the
  # textual pin runs everywhere, the behavioural check when the
  # deps are loadable.
  my $rs_file = "$Bin/../app/lib/perl5/VGNC/CaptchaForm/RequestSymbol.pm";
  open my $rs_fh, '<', $rs_file or die "cannot read $rs_file: $!";
  my $rs_source = do { local $/; <$rs_fh> };
  close $rs_fh;
  like $rs_source, qr/has\s*'\+expected_action'\s*=>.*default\s*=>\s*'request_symbol'/s,
    "RequestSymbol.pm overrides expected_action to 'request_symbol'";

  my $deps_ok = eval {
    require Email::Valid;
    require HGNC::Mailer;
    1;
  };
  SKIP: {
    skip 'Email::Valid/HGNC::Mailer not installed (container-only deps)', 3 unless $deps_ok;
    {
      package RequestSymbolTestForm;
      use Moose;
      extends 'VGNC::CaptchaForm::RequestSymbol';
      has '+_user_agent' => ( default => sub { main::RecordingUA->new } );
      no Moose;
      __PACKAGE__->meta->make_immutable;
    }
    local %ENV = %ENV;
    $ENV{VGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
    $ENV{VGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
    $ENV{VGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
    # is_test => 1 keeps BUILD from sending mail; the invalid email
    # guarantees a non-Recaptcha error so the BUILD is_test grep does
    # not dereference undef.
    my $form = RequestSymbolTestForm->new(
      recaptcha => 'some-token',
      email     => 'not-an-email',
      is_test   => 1
    );
    my $ua = $form->_user_agent;
    is scalar @{ $ua->{recording_posts} }, 1, 'one assessment request posted';
    my %rest = eval { @{ $ua->{recording_posts}[0]{rest} } };
    my $event = eval { JSON->new->utf8->decode( $rest{Content} )->{event} } || {};
    is $event->{expectedAction}, 'request_symbol',
      'request symbol form expects the request_symbol action';
  }
};

done_testing;
