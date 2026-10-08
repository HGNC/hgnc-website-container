#!/usr/bin/env perl
#
# R5b live header canonical check (F1): static-path responses on the
# dev stack's :8079 vhost must carry exactly one
#   Link: <base + clean directory URL>; rel="canonical"
# HTTP header — byte-exact, query strings dropped, /index.html
# normalized to the clean directory URL — and the two dynamic report
# shells, the two error pages, /cgi-bin/ and asset paths must carry
# none (C5: a canonical Link on a report shell would mis-canonicalize
# the entire report family; error-page canonicalization is a PRD
# non-goal).
#
# The base comes from the same env var that feeds the Apache config
# interpolation (CANONICAL_BASE_URL), falling back to the
# docker-compose dev literal, so a header emitted from a different
# base fails loudly here rather than self-confirming.
#
# Stack reachability follows the existing t/*.t convention
# (captcha_form.t / sql_mode.t): the check skips with a reason when
# the stack is not reachable — stack-down ownership stays with
# stack-proof.sh's webserver check.
use strict;
use warnings;
use FindBin qw($Bin);

use Test::More;
use LWP::UserAgent;

my $base = $ENV{CANONICAL_BASE_URL} // 'http://localhost:8079';

my $ua = LWP::UserAgent->new( timeout => 10 );
$ua->max_redirect(0);    # observe the actual response (301s included), never follow
$ua->parse_head(0);     # HTML <link> tags must not become synthetic Link
                        # response headers - this check asserts the HTTP
                        # header channel (R2), not the html channel (R1)

# Probe once up front with a plain agent: unreachable stack -> skip_all
# with reason. (The probe gets its own agent because with
# max_redirect(0) this LWP stamps *every* response - success included
# - with a "Redirect loop detected" Client-Warning, so that header
# cannot double as an error marker on the assertion agent.)
my $probe_ua = LWP::UserAgent->new( timeout => 5 );
$probe_ua->parse_head(0);
my $probe = eval { $probe_ua->head("$base/") };
if ( $@ or !$probe or $probe->header('Client-Warning') ) {
  my $why = $@ ? "$@" : 'connection failed';
  ( $why =~ s/\s+/ /g );
  plan skip_all =>
      "dev stack not reachable at $base ($why) - "
    . 'stack-down reporting is owned by stack-proof.sh';
}

# Every Link header value (list context — "exactly one" is only
# assertable when all instances are collected), filtered to those
# carrying rel="canonical". The values themselves are always compared
# byte-exact (eq), never by pattern.
sub canonical_link_headers {
  my ($res) = @_;
  my @links = $res->header('Link');
  return grep { defined $_ && $_ =~ /\brel="canonical"/ } @links;
}

# The expected canonical Link value for a clean directory URL path
# (for / the path is itself /, so the expected value is
# "<$base/>; rel=\"canonical\"").
sub expected_link {
  my ($path) = @_;
  return "<$base$path>; rel=\"canonical\"";
}

subtest 'present-set: exactly one byte-exact canonical Link' => sub {
  for my $path ( '/', '/about/', '/download/custom/' ) {
    my $res = $ua->get("$base$path");
    ok $res->is_success, "GET $path is 2xx (got @{[ $res->code ]})";
    my @canon = canonical_link_headers($res);
    is scalar(@canon), 1,
      "$path: exactly one canonical Link header (found @{[ scalar @canon ]})";
    is( ($canon[0] // '(none)'), expected_link($path),
      "$path: canonical Link value is byte-exact" );
  }
};

subtest 'normalization: /index.html and query strings drop to the clean URL' => sub {
  my %cases = (
    '/index.html'    => '/',
    '/about/?utm=x'  => '/about/',
  );
  for my $req_path ( sort keys %cases ) {
    my $clean = $cases{$req_path};
    my $res = $ua->get("$base$req_path");
    ok $res->is_success, "GET $req_path is 2xx (got @{[ $res->code ]})";
    my @canon = canonical_link_headers($res);
    is scalar(@canon), 1,
      "$req_path: exactly one canonical Link header (found @{[ scalar @canon ]})";
    is( ($canon[0] // '(none)'), expected_link($clean),
      "$req_path: canonicalizes to the clean URL $clean (query dropped, index.html normalized)" );
  }
};

subtest 'absent-set: no canonical Link regardless of status' => sub {
  # C5: a Link header on the report shells would mis-canonicalize the
  # entire report family; error canonicalization is a PRD non-goal;
  # /cgi-bin/ responses are dynamic; the css path proves the scope is
  # not matching arbitrary assets; the 404 proves non-2xx stays clean.
  for my $path ( qw(
      /data/gene-symbol-report/
      /data/genegroup/
      /errors/404/
      /errors/500/
      /cgi-bin/gene/symbol-report
      /css/default-bf.css
      /no-such-page-f1/
    ) )
  {
    my $res = $ua->get("$base$path");
    ok defined $res->code, "GET $path returned a status (@{[ $res->code ]})";
    my @canon = canonical_link_headers($res);
    is scalar(@canon), 0,
      "$path (status @{[ $res->code ]}): no canonical Link header"
      or diag explain \@canon;
  }
};

subtest 'consistency: html and header bases agree' => sub {
  my $res = $ua->get("$base/about/");
  like $res->decoded_content, qr{\Qhref="$base/about/"\E},
    '/about/ body carries href="$base/about/" (the html canonical uses the same base as the header)';
};

done_testing;
