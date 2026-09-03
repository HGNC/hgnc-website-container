#!/usr/bin/env perl
#
# Integration drift guard: HGNC::CaptchaForm (VGNC stack) reads its
# reCAPTCHA Enterprise credentials from %ENV at request time:
#   VGNC_RECAPTCHA_PROJECT_ID, VGNC_RECAPTCHA_API_KEY,
#   VGNC_RECAPTCHA_SITE_KEY
# Under mod_perl the container environment only reaches request-time
# %ENV if the vhost PerlPassEnv's the variable, and docker-compose only
# provides it via the webserver-vgnc-dev environment block. This test
# pins that wiring so none of the three sides can drift silently.
# Ported from hgnc-website-dev-stack t/captcha_env_wiring.t with
# VGNC_-prefixed variable names.
use strict;
use warnings;
use FindBin qw($Bin);

use Test::More;

my $conf_file    = "$Bin/../../conf.d/jekyll.conf";
my $compose_file = "$Bin/../../../docker-compose.yml";
my $sample_env   = "$Bin/../../../sample.env";

sub slurp {
  my ($path) = @_;
  open my $fh, '<', $path or die "cannot read $path: $!";
  my $content = do { local $/; <$fh> };
  close $fh;
  return $content;
}

my $conf    = slurp($conf_file);
my $compose = eval { slurp($compose_file) };    # may not exist in submodule-only checkouts
my $sample  = eval { slurp($sample_env) };

my @vars = qw(
  VGNC_RECAPTCHA_PROJECT_ID
  VGNC_RECAPTCHA_API_KEY
  VGNC_RECAPTCHA_SITE_KEY
);

for my $var (@vars) {
  my $passes = () = $conf =~ /^\s*PerlPassEnv $var$/mg;
  is $passes, 2, "PerlPassEnv $var present in both vhosts"
    or diag "found $passes occurrences (expected 2: dev :8079 and dist :8080 vhosts)";
}

SKIP: {
  skip 'docker-compose.yml not present', scalar(@vars) unless defined $compose;
  for my $var (@vars) {
    like $compose, qr/$var=\$\{$var\}/,
      "docker-compose passes $var to webserver-vgnc-dev";
  }
}

SKIP: {
  skip 'sample.env not present', scalar(@vars) unless defined $sample;
  for my $var (@vars) {
    like $sample, qr/^$var=/m, "sample.env documents $var";
  }
}

done_testing;
