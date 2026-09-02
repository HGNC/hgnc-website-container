#!/usr/bin/env perl
#
# Integration drift guard: HGNC::CaptchaForm reads its secret from
# $ENV{HGNC_RECAPTCHA_SECRET} at request time. Under mod_perl the
# container environment only reaches request-time %ENV if the vhost
# PerlPassEnv's the variable, and docker-compose only provides it via
# the webserver-dev environment block. This test pins that wiring so
# none of the three sides can drift silently.
use strict;
use warnings;
use FindBin qw($Bin);

use Test::More;

my $conf_file = "$Bin/../../../conf.d/jekyll.conf";
my $compose_file = "$Bin/../../../../docker-compose.yml";

sub slurp {
  my ($path) = @_;
  open my $fh, '<', $path or die "cannot read $path: $!";
  my $content = do { local $/; <$fh> };
  close $fh;
  return $content;
}

my $conf    = slurp($conf_file);
my $compose = eval { slurp($compose_file) };    # may not exist in submodule-only checkouts

my $passes = () = $conf =~ /^\s*PerlPassEnv HGNC_RECAPTCHA_SECRET$/mg;
is $passes, 2, 'PerlPassEnv HGNC_RECAPTCHA_SECRET present in both vhosts'
  or diag "found $passes occurrences (expected 2: dev :8079 and dist :8080 vhosts)";

SKIP: {
  skip 'docker-compose.yml not present', 1 unless defined $compose;
  like $compose, qr/HGNC_RECAPTCHA_SECRET: \$\{HGNC_RECAPTCHA_SECRET\}/,
    'docker-compose passes HGNC_RECAPTCHA_SECRET to webserver-dev';
}

done_testing;
