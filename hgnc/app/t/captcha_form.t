#!/usr/bin/env perl
#
# Tests for HGNC::CaptchaForm recaptcha secret handling.
#
# The secret must come from the HGNC_RECAPTCHA_SECRET environment
# variable; it must never be hardcoded in the module source.
use strict;
use warnings;
use FindBin qw($Bin);
use lib "$Bin/../lib/perl5";

use Test::More;
use HTTP::Response;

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
    my ( $self, $url, $form ) = @_;
    push @{ $self->{recording_posts} }, { url => $url, form => [@$form] };
    return HTTP::Response->new( 200, 'OK', undef,
      '{"success": true}' );
  }
}

{
  package TestForm;
  use Moose;
  with 'HGNC::CaptchaForm';
  has '+_user_agent' => ( default => sub { RecordingUA->new } );
  no Moose;
}

subtest 'no hardcoded secret in module source' => sub {
  open my $fh, '<', $module_file or die "cannot read $module_file: $!";
  my $source = do { local $/; <$fh> };
  close $fh;
  # Match only the key's public prefix (the full private value is
  # deliberately not reproduced here) and only quoted 40-char runs,
  # so comments/identifiers do not trip the shape check.
  unlike $source, qr/6Le_9yAT/, 'old secret prefix must not remain in source';
  unlike $source, qr/'[0-9A-Za-z_-]{40}'/,
    'no quoted recaptcha-shaped (40 char) secret in source';
};

subtest 'dies when HGNC_RECAPTCHA_SECRET is unset' => sub {
  local %ENV = %ENV;
  delete $ENV{HGNC_RECAPTCHA_SECRET};
  my $form;
  my $lived = eval {
    $form = TestForm->new( recaptcha => 'some-token' );
    1;
  };
  ok !$lived, 'construction dies without the env var';
  like $@, qr/HGNC_RECAPTCHA_SECRET/,
    'error names the missing environment variable';
};

subtest 'dies when HGNC_RECAPTCHA_SECRET is empty' => sub {
  # docker compose defaults an unset ${HGNC_RECAPTCHA_SECRET} to a
  # blank string, so the empty value is the realistic failure mode.
  local %ENV = %ENV;
  $ENV{HGNC_RECAPTCHA_SECRET} = '';
  my $lived = eval {
    TestForm->new( recaptcha => 'some-token' );
    1;
  };
  ok !$lived, 'construction dies with an empty env var';
  like $@, qr/HGNC_RECAPTCHA_SECRET/,
    'error names the missing environment variable';
};

subtest 'secret is taken from the environment' => sub {
  local %ENV = %ENV;
  $ENV{HGNC_RECAPTCHA_SECRET} = 'test-secret-value';
  my $form = TestForm->new( recaptcha => 'some-token' );
  my $ua = $form->_user_agent;
  is scalar @{ $ua->{recording_posts} }, 1, 'one verification request posted';
  my $post = $ua->{recording_posts}[0];
  is $post->{url}, 'https://www.google.com/recaptcha/api/siteverify',
    'posted to the siteverify endpoint';
  is_deeply $post->{form},
    [ secret => 'test-secret-value', response => 'some-token' ],
    'posted form uses the env secret and the recaptcha response';
};

done_testing;
