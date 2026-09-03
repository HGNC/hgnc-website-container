#!/usr/bin/env perl
#
# Integration drift guard: HGNC::CaptchaForm reads its reCAPTCHA
# Enterprise credentials from %ENV at request time:
#   HGNC_RECAPTCHA_PROJECT_ID, HGNC_RECAPTCHA_API_KEY,
#   HGNC_RECAPTCHA_SITE_KEY
# Under mod_perl the container environment only reaches request-time
# %ENV if the vhost PerlPassEnv's the variable, and docker-compose only
# provides it via the webserver-dev environment block. This test pins
# that wiring so none of the three sides can drift silently.
use strict;
use warnings;
use FindBin qw($Bin);

use Test::More;

my $conf_file    = "$Bin/../../../conf.d/jekyll.conf";
my $compose_file = "$Bin/../../../../docker-compose.yml";
my $sample_env   = "$Bin/../../../../sample.env";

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
  HGNC_RECAPTCHA_PROJECT_ID
  HGNC_RECAPTCHA_API_KEY
  HGNC_RECAPTCHA_SITE_KEY
);

for my $var (@vars) {
  my $passes = () = $conf =~ /^\s*PerlPassEnv $var$/mg;
  is $passes, 2, "PerlPassEnv $var present in both vhosts"
    or diag "found $passes occurrences (expected 2: dev :8079 and dist :8080 vhosts)";
}

unlike $conf, qr/PerlPassEnv HGNC_RECAPTCHA_SECRET/,
  'obsolete v2 HGNC_RECAPTCHA_SECRET is no longer passed through';

SKIP: {
  skip 'docker-compose.yml not present', 1 unless defined $compose;
  for my $var (@vars) {
    like $compose, qr/$var: \$\{$var\}/,
      "docker-compose passes $var to webserver-dev";
  }
  unlike $compose, qr/HGNC_RECAPTCHA_SECRET/,
    'obsolete v2 HGNC_RECAPTCHA_SECRET removed from docker-compose';
}

SKIP: {
  skip 'sample.env not present', 1 unless defined $sample;
  for my $var (@vars) {
    like $sample, qr/^$var=/m, "sample.env documents $var";
  }
  unlike $sample, qr/HGNC_RECAPTCHA_SECRET/,
    'obsolete v2 HGNC_RECAPTCHA_SECRET removed from sample.env';
}

done_testing;
