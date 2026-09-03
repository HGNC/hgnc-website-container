#!/usr/bin/env perl
#
# Tests for HGNC::CaptchaForm reCAPTCHA Enterprise (Create Assessment)
# verification.
#
# Credentials must come from environment variables; they must never be
# hardcoded in the module source.
use strict;
use warnings;
use FindBin qw($Bin);
use lib "$Bin/../lib/perl5";

use Test::More;
use HTTP::Response;
use JSON;

my $module_file = "$Bin/../lib/perl5/HGNC/CaptchaForm.pm";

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

sub with_env {
  my (%env) = @_;
  local %ENV = %ENV;
  delete @ENV{qw(HGNC_RECAPTCHA_PROJECT_ID HGNC_RECAPTCHA_API_KEY HGNC_RECAPTCHA_SITE_KEY)};
  $ENV{$_} = $env{$_} for keys %env;
  return $_[1]; # not used; callers wrap in a block instead
}

subtest 'no hardcoded credentials in module source' => sub {
  open my $fh, '<', $module_file or die "cannot read $module_file: $!";
  my $source = do { local $/; <$fh> };
  close $fh;
  unlike $source, qr/6Le_9yAT/, 'old site/secret key prefix must not remain in source';
  unlike $source, qr/'[0-9A-Za-z_-]{40}'/,
    'no quoted recaptcha-shaped (40 char) key in source';
};

subtest 'dies when any credential env var is unset' => sub {
  my %full = (
    HGNC_RECAPTCHA_PROJECT_ID => 'test-project',
    HGNC_RECAPTCHA_API_KEY    => 'test-api-key',
    HGNC_RECAPTCHA_SITE_KEY   => 'test-site-key',
  );
  for my $missing (sort keys %full) {
    my %env = %full;
    delete $env{$missing};
    local %ENV = %ENV;
    delete @ENV{qw(HGNC_RECAPTCHA_PROJECT_ID HGNC_RECAPTCHA_API_KEY HGNC_RECAPTCHA_SITE_KEY)};
    $ENV{$_} = $env{$_} for keys %env;
    my $lived = eval { TestForm->new( recaptcha => 'some-token' ); 1 };
    ok !$lived, "construction dies without $missing";
    like $@, qr/$missing/, "error names the missing environment variable ($missing)";
  }
};

subtest 'dies when any credential env var is empty' => sub {
  # docker compose defaults an unset ${VAR} to a blank string, so the
  # empty value is the realistic failure mode.
  for my $empty (qw(HGNC_RECAPTCHA_PROJECT_ID HGNC_RECAPTCHA_API_KEY HGNC_RECAPTCHA_SITE_KEY)) {
    local %ENV = %ENV;
    $ENV{HGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
    $ENV{HGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
    $ENV{HGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
    $ENV{$empty} = '';
    my $lived = eval { TestForm->new( recaptcha => 'some-token' ); 1 };
    ok !$lived, "construction dies with an empty $empty";
    like $@, qr/$empty/, "error names the empty environment variable ($empty)";
  }
};

subtest 'assessment request shape' => sub {
  local %ENV = %ENV;
  $ENV{HGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{HGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{HGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form = TestForm->new( recaptcha => 'some-token' );
  my $ua = $form->_user_agent;
  is scalar @{ $ua->{recording_posts} }, 1, 'one assessment request posted';
  my $post = $ua->{recording_posts}[0];
  is $post->{url},
    'https://recaptchaenterprise.googleapis.com/v1/projects/test-project/assessments?key=test-api-key',
    'posted to the Create Assessment endpoint with the API key';
  my %rest = @{ $post->{rest} };
  is $rest{'Content-Type'}, 'application/json', 'request is JSON';
  my $event = JSON->new->utf8->decode( $rest{Content} )->{event};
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
  # (same as HGNC::CaptchaForm::Feedback BUILD).
  ok !$form->errors, 'valid token with matching action records no error';
};

subtest 'invalid token is rejected' => sub {
  no warnings 'once';
  local *RecordingUA::post = sub {
    my ( $self, $url, @rest ) = @_;
    push @{ $self->{recording_posts} }, { url => $url, rest => [@rest] };
    return HTTP::Response->new( 200, 'OK', undef,
      '{"tokenProperties":{"valid":false,"invalidReason":"EXPIRED"},"riskAnalysis":{}}' );
  };
  local %ENV = %ENV;
  $ENV{HGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{HGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{HGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form = TestForm->new( recaptcha => 'some-token' );
  ok $form->has_errors, 'invalid token records an error';
  like join( "\n", @{ $form->errors } ), qr/^Recaptcha\. Invalid recaptcha response$/,
    'error is reported under the Recaptcha key';
};

subtest 'action mismatch is rejected' => sub {
  no warnings 'once';
  local *RecordingUA::post = sub {
    my ( $self, $url, @rest ) = @_;
    return HTTP::Response->new( 200, 'OK', undef,
      '{"tokenProperties":{"valid":true,"action":"login"},"riskAnalysis":{"score":0.9}}' );
  };
  local %ENV = %ENV;
  $ENV{HGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{HGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{HGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form = TestForm->new( recaptcha => 'some-token' );
  ok $form->has_errors, 'action mismatch records an error';
  like join( "\n", @{ $form->errors } ), qr/^Recaptcha\. Invalid recaptcha response$/,
    'error is reported under the Recaptcha key';
};

subtest 'missing token is rejected without any request' => sub {
  local %ENV = %ENV;
  $ENV{HGNC_RECAPTCHA_PROJECT_ID} = 'test-project';
  $ENV{HGNC_RECAPTCHA_API_KEY}    = 'test-api-key';
  $ENV{HGNC_RECAPTCHA_SITE_KEY}   = 'test-site-key';
  my $form;
  my $lived = eval { $form = TestForm->new( recaptcha => '' ); 1 };
  ok $lived, 'empty recaptcha does not croak';
  ok $form->has_errors, 'empty recaptcha records an error';
  like join( "\n", @{ $form->errors } ), qr/^Recaptcha\. Not provided$/;

  my $ua = $form->_user_agent;
  is scalar @{ $ua->{recording_posts} }, 0, 'no assessment request was posted';
};

done_testing;
