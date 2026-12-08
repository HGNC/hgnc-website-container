#!/usr/bin/env perl
#
# Static page-parity gate (F1; gate name of record: "static
# page-parity gate"): the built tree must match the pinned baseline
# manifest byte-for-byte. The page set is every *.html file under the
# tree root (recursively) plus the tree-root robots.txt, and nothing
# else; for every page the tree's byte size and SHA-256 (over the raw
# bytes) must equal the manifest record. A single flipped byte in a
# single page fails here naming that page - that is the bar every
# later swap slice (F2a/F2b/F3/F4) must clear against the pinned
# Jekyll baseline.
#
# This gate must never vacuously pass, and it never skips (the F3
# lesson: prove exits 0 on skips): a missing, unreadable, empty or
# malformed manifest, a missing or page-less tree, or an env-knob
# path that does not resolve all FAIL with guidance. The default run
# is red on the missing baseline manifest between this gate's landing
# (F1 Task 1) and the baseline capture (F1 Task 2) - the commissioning
# RED profile (the F0 Task 1->2 precedent): only the capture greens
# it, never a gate-code change.
#
# Env knobs (scratch drives here; the F3 dist-assertion reuse):
#   STATIC_PAGE_PARITY_TREE      tree root, default $Bin/../../dev
#   STATIC_PAGE_PARITY_MANIFEST  manifest, default $Bin/../../baseline/dev-pages.tsv
# Relative env values resolve against the cwd of the prove invocation
# (of record: server/hgnc/app); absolute paths are accepted as-is.
use strict;
use warnings;
use FindBin qw($Bin);

use File::Find;
use Digest::SHA;
use Test::More;

my $tree_root = $ENV{STATIC_PAGE_PARITY_TREE} // "$Bin/../../dev";
( $tree_root =~ s{/+$}{} );    # normalize, so the walk's prefix strip below is exact
my $manifest = $ENV{STATIC_PAGE_PARITY_MANIFEST} // "$Bin/../../baseline/dev-pages.tsv";

# Guards pass visibly when healthy and fail loudly with guidance
# otherwise, ending the run: parity against a missing or corrupt
# input would be vacuous, and continuing would bury the real reason
# under a cascade of secondary failures. This gate never skips.
sub guard {
  my ( $cond, $name, @guidance ) = @_;
  if ($cond) {
    pass $name;
    return 1;
  }
  fail $name;
  diag $_ for @guidance;
  done_testing;
  exit 0;    # control-flow exit only; Test2 still forces a non-zero exit on the failed assertion
}

# Knob-aware guidance for the tree/manifest guards.
my $tree_note = exists $ENV{STATIC_PAGE_PARITY_TREE}
  ? "STATIC_PAGE_PARITY_TREE='$ENV{STATIC_PAGE_PARITY_TREE}' - relative env values resolve against the cwd of the prove invocation (of record: server/hgnc/app); absolute paths are accepted; unset the variable to fall back to the default ($Bin/../../dev)."
  : "The tree root is the default $Bin/../../dev (override with STATIC_PAGE_PARITY_TREE).";
my $manifest_note = exists $ENV{STATIC_PAGE_PARITY_MANIFEST}
  ? "STATIC_PAGE_PARITY_MANIFEST='$ENV{STATIC_PAGE_PARITY_MANIFEST}' - relative env values resolve against the cwd of the prove invocation (of record: server/hgnc/app); absolute paths are accepted; unset the variable to fall back to the default ($Bin/../../baseline/dev-pages.tsv)."
  : "The manifest is the default $Bin/../../baseline/dev-pages.tsv (override with STATIC_PAGE_PARITY_MANIFEST).";

# --- fail-loud guards (this gate never skips) -------------------------

guard( -d $tree_root,
  "tree root present: $tree_root",
  $tree_note,
  'The gate compares the BUILT tree, and the pipeline is its only writer. Rebuild dev in-container if the default tree is intended:',
  q{  docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'},
);

my @tree_pages;    # paths relative to the tree root, sorted below
find(
  {
    no_chdir => 1,
    wanted   => sub {
      return unless -f $_;
      ( my $rel = $File::Find::name ) =~ s{^\Q$tree_root\E/}{};
      # Page-set contract: every *.html at any depth, plus robots.txt
      # at the tree root only - a nested robots.txt is not a page.
      return unless $rel =~ /\.html$/ || $rel eq 'robots.txt';
      push @tree_pages, $rel;
    },
  },
  $tree_root
);
@tree_pages = sort @tree_pages;    # deterministic order

# Zero pages walked can never parity-check anything - that is this
# gate's env-agnostic "implausibly small tree" floor. (The R5a
# 150-page floor cannot apply here: the gate is env-switchable, and
# the scratch drive trees carry three pages.)
guard( scalar(@tree_pages),
  "tree walk found pages under $tree_root (@{[ scalar @tree_pages ]} pages)",
  'No *.html file at any depth and no root robots.txt were found - missing, empty, or wrong tree root?',
  $tree_note,
  'Rebuild dev in-container if the default tree is intended:',
  q{  docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'},
);

guard( -f $manifest,
  "baseline manifest present: $manifest",
  'The pinned manifest is the record this gate holds the built tree to, and it does not exist. Capture it from server/hgnc with:',
  '  perl baseline/capture-manifest.pl dev baseline/dev-pages.tsv',
  '(--regen overwrites an existing manifest; scratch drives point the manifest at a captured scratch copy.)',
  $manifest_note,
  'Until the baseline is captured (F1 Task 2) this red is the expected commissioning profile - the gate never skips.',
);

my @manifest_lines;
my $manifest_fh;
open $manifest_fh, '<', $manifest
  or guard( 0,    # always fails and finishes the run
  "baseline manifest readable: $manifest",
  "open failed: $!" );
binmode $manifest_fh;    # byte-exact record bytes, no layers
@manifest_lines = <$manifest_fh>;
close $manifest_fh;

guard( scalar(@manifest_lines),
  "baseline manifest non-empty: $manifest (@{[ scalar @manifest_lines ]} lines)",
  'The manifest file exists but carries no content. Recapture it from server/hgnc:',
  '  perl baseline/capture-manifest.pl --regen dev baseline/dev-pages.tsv',
);

# --- parse the manifest -----------------------------------------------

my ( %manifest, @malformed );    # $manifest{$path} = [ $bytes, $sha_hex ]
my $lineno = 0;
for my $line (@manifest_lines) {
  $lineno++;
  chomp $line;    # trailing \n only: nothing else is normalized (CRLF stays and is rejected below)
  next if $line =~ /^#/;    # comment header line: allowed, skipped
  my @fields = split /\t/, $line, -1;
  if (   @fields == 3
      && length $fields[0]
      && $fields[0] !~ m{^/}              # the contract is relative paths
      && $fields[1] =~ /^\d+$/            # byte size, digits only
      && $fields[2] =~ /^[0-9a-f]{64}$/ ) # sha256, lowercase hex
  {
    if ( exists $manifest{ $fields[0] } ) {
      push @malformed, "manifest line $lineno: duplicate path '$fields[0]'";
    } else {
      $manifest{ $fields[0] } = [ 0 + $fields[1], $fields[2] ];
    }
  } else {
    ( my $shown = length $line ? $line : '(blank line)' ) =~ s/\t/\\t/g;
    $shown =~ s/\r/\\r/g;
    push @malformed,
      "manifest line $lineno: expected 'path <TAB> bytes <TAB> sha256 (64 lowercase hex)', got '$shown'";
  }
}

guard( !@malformed,
  "manifest format: every data line is 'path <TAB> bytes <TAB> sha256' ($manifest)",
  ( map { "  $_" } @malformed ),
  'Malformed lines are rejected, never silently ignored. Recapture the manifest from server/hgnc:',
  '  perl baseline/capture-manifest.pl --regen dev baseline/dev-pages.tsv',
);

guard( scalar( keys %manifest ),
  "manifest carries page entries: $manifest (@{[ scalar keys %manifest ]} entries)",
  'The manifest holds only comment lines. Recapture it from server/hgnc:',
  '  perl baseline/capture-manifest.pl --regen dev baseline/dev-pages.tsv',
);

# --- page-set equality -------------------------------------------------

subtest 'page set: tree and manifest name the same pages' => sub {
  my %tree_set     = map { $_ => 1 } @tree_pages;
  my @in_tree      = grep { !$manifest{$_} } @tree_pages;
  my @in_manifest  = grep { !$tree_set{$_} } sort keys %manifest;

  is_deeply [ sort keys %manifest ], [ @tree_pages ],
    'page set equality: '
    . scalar(@tree_pages) . ' pages walked, '
    . scalar( keys %manifest ) . ' recorded in the manifest';

  # One-sided pages fail naming the page and its side - the failure
  # class an added page (in tree) or a removed page (in manifest)
  # produces.
  fail "page set: $_ in tree, not in manifest" for @in_tree;
  fail "page set: $_ in manifest, not in tree" for @in_manifest;
};

# --- per-page byte parity ----------------------------------------------

subtest 'page parity: byte size and sha256 match for every page' => sub {
  for my $path (@tree_pages) {
    next unless $manifest{$path};    # one-sided pages already failed in the page-set subtest

    my $full = "$tree_root/$path";
    my $fh;
    unless ( open $fh, '<', $full ) {
      fail "page readable: $path";
      diag "cannot read $full: $!";
      next;
    }
    binmode $fh;    # hash over raw bytes
    my $size = -s $fh;
    my $sha  = Digest::SHA->new(256)->addfile($fh)->hexdigest;
    close $fh;

    my ( $m_size, $m_sha ) = @{ $manifest{$path} };
    is_deeply [ $size, $sha ], [ $m_size, $m_sha ], "page parity: $path";
  }
};

done_testing;
