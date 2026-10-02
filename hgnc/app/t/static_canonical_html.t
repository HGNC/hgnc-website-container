#!/usr/bin/env perl
#
# R5a build-time canonical property check (F1): every page in the
# Jekyll build output (server/hgnc/dev) except the two dynamic report
# shells and the two error pages must carry exactly one
# <link rel="canonical"> whose href byte-equals the base URL plus the
# page's own directory URL (leading slash, trailing slash included).
# The excluded pages must carry none (ADR 0001: the shells get their
# canonical from client-side JS after route resolution; error-page
# canonicalization is a PRD non-goal).
#
# The base comes from the same env var the rebuild consumes, falling
# back to the docker-compose dev literal, so a rebuild against a
# different base fails loudly here rather than self-confirming.
#
# This is a property check over the built artifact, so it fails with
# guidance when the build output is missing or implausibly small —
# it must never vacuously pass on an absent build.
use strict;
use warnings;
use FindBin qw($Bin);

use File::Find;
use Test::More;

my $dev_dir = "$Bin/../../dev";

my $base = $ENV{CANONICAL_BASE_URL} // 'http://localhost:8079';

# The two report shells and the two error pages (paths relative to dev/).
my %excluded = map { $_ => 1 } qw(
  data/gene-symbol-report/index.html
  data/genegroup/index.html
  errors/404/index.html
  errors/500/index.html
);

sub slurp {
  my ($path) = @_;
  open my $fh, '<', $path or die "cannot read $path: $!";
  my $content = do { local $/; <$fh> };
  close $fh;
  return $content;
}

# The hrefs of every <link> element whose rel contains "canonical".
# Attribute order and single/double quoting may vary:
#   <link href="..." rel="canonical"> and <link rel="canonical" href='...'>
# both count. The href is captured raw so the caller can compare it
# byte-exactly (eq), never by pattern.
sub canonical_hrefs {
  my ($html) = @_;
  my @hrefs;
  while ( $html =~ /<link\b([^>]*)>/gi ) {
    my $attrs = $1;
    # In list context the regex returns (quote, value); discard the
    # quote via undef so $rel/$href bind to the values themselves.
    my (undef, $rel) = $attrs =~ /(?:^|\s)rel\s*=\s*(["'])(.*?)\1/i;
    next unless defined $rel && $rel =~ /\bcanonical\b/i;
    my (undef, $href) = $attrs =~ /(?:^|\s)href\s*=\s*(["'])(.*?)\1/i;
    push @hrefs, defined $href ? $href : '(canonical link without href)';
  }
  return @hrefs;
}

# The page's served directory URL: root index.html -> '/',
# dir/index.html -> '/dir/' (leading slash, trailing slash).
sub page_url {
  my ($rel) = @_;
  return '/' if $rel eq 'index.html';
  ( my $url = $rel ) =~ s{/index\.html$}{/};
  return "/$url";
}

my @html_files;
find(
  {
    no_chdir => 1,
    wanted   => sub {
      return unless -f $_ && /\.html$/;
      ( my $rel = $File::Find::name ) =~ s{^\Q$dev_dir\E/}{};
      # Skip the IcoMoon/EBI vendor font-demo pages: they carry no
      # front-matter, so Jekyll copies them verbatim — no layout, no
      # meta-tags.html include, and no injectable canonical without
      # editing vendor sources (user-approved execution-time
      # correction; see the F1 spec's Constraints).
      return if $rel =~ m{^fonts/};
      push @html_files, $rel;
    },
  },
  $dev_dir
);
@html_files = sort @html_files;    # deterministic order

cmp_ok scalar(@html_files), '>=', 150,
  'build output present and plausible (' . scalar(@html_files) . ' html files)'
  or diag 'build output missing/stale - run the in-container rebuild: '
  . q{docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'};

subtest 'excluded pages carry no canonical link' => sub {
  my %walked = map { $_ => 1 } @html_files;
  for my $rel ( sort keys %excluded ) {
    ok $walked{$rel}, "$rel present in the build output";
    next unless $walked{$rel};
    my @canon = canonical_hrefs( slurp("$dev_dir/$rel") );
    is scalar(@canon), 0, "$rel carries no canonical link"
      or diag explain \@canon;
  }
};

subtest 'every other page carries exactly one byte-exact canonical' => sub {
  for my $rel (@html_files) {
    next if $excluded{$rel};
    my $expected = $base . page_url($rel);
    my @canon    = canonical_hrefs( slurp("$dev_dir/$rel") );
    is_deeply \@canon, [$expected],
      "$rel: exactly one canonical link ($expected)";
  }
};

done_testing;
