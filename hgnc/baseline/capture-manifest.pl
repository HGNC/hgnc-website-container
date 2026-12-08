#!/usr/bin/env perl
#
# capture-manifest.pl - manifest writer for the static page-parity
# gate (F1). Captures the page set of a built tree into the sorted
# TSV manifest the gate (app/t/static_page_parity.t) holds the tree
# to:
#
#   relative-path <TAB> byte-size <TAB> sha256 (lowercase hex)
#
# The page set is every *.html file under the tree root (recursively)
# plus the tree-root robots.txt - nothing else. The writer and the
# gate are deliberately independent implementations sharing no
# module: the TSV format above is the contract between them, so a
# bug on one side cannot self-confirm on the other.
#
# The manifest content is deterministic - the format-contract comment
# plus one record per page, sorted by path, no timestamps - so two
# captures of a byte-identical tree are byte-identical (the F1 Task 2
# double-build determinism check cmp's two captures).
#
# Refuses to overwrite an existing manifest unless --regen is given.
#
# usage: capture-manifest.pl [--regen] <tree-root> <manifest-out>
use strict;
use warnings;
use File::Find;
use Digest::SHA;

my $regen = 0;
my @positional;
for my $arg (@ARGV) {
  if    ( $arg eq '--regen' ) { $regen = 1 }
  elsif ( $arg =~ /^-/ )      { warn "unknown option '$arg'\n"; usage() }
  elsif ( @positional == 2 )  { usage() }
  else                        { push @positional, $arg }
}
@positional == 2 or usage();

my ( $tree_root, $manifest_out ) = @positional;
( $tree_root =~ s{/+$}{} );    # normalize, so the walk's prefix strip below is exact

-d $tree_root
  or die "tree root '$tree_root' is not a directory\n";

if ( -e $manifest_out && !$regen ) {
  die "manifest '$manifest_out' already exists - pass --regen to overwrite it\n";
}

# Page-set walk: every *.html at any depth, plus robots.txt at the
# tree root only (a nested robots.txt is not a page).
my @pages;    # paths relative to the tree root, sorted below
find(
  {
    no_chdir => 1,
    wanted   => sub {
      return unless -f $_;
      ( my $rel = $File::Find::name ) =~ s{^\Q$tree_root\E/}{};
      return unless $rel =~ /\.html$/ || $rel eq 'robots.txt';
      push @pages, $rel;
    },
  },
  $tree_root
);
@pages = sort @pages;    # deterministic, diffable order

@pages
  or die "no pages (*.html, or the root robots.txt) found under '$tree_root'"
  . " - refusing to write an empty manifest\n";

# Hash every page BEFORE creating the output file, so a failure
# midway leaves no partial manifest behind.
my @records;    # one [ $path, $bytes, $sha_hex ] per page, in sorted order
for my $rel (@pages) {
  my $full = "$tree_root/$rel";
  my $fh;
  open $fh, '<', $full
    or die "cannot read $full: $!\n";
  binmode $fh;    # hash over raw bytes
  my $digest = Digest::SHA->new(256);
  $digest->addfile($fh);
  my $size = -s $fh;
  close $fh;
  die "cannot stat $full\n" unless defined $size;
  push @records, [ $rel, $size, $digest->hexdigest ];
}

open my $out, '>', $manifest_out
  or die "cannot write $manifest_out: $!\n";
binmode $out;

print {$out}
  "# static page-parity manifest — format: path <TAB> bytes <TAB> sha256 (lowercase hex); '#' lines are comments\n";
# (The em dash above is the raw UTF-8 byte sequence from the format contract
# in the F1 spec's Code Style - written as source bytes, not \N{EM DASH}, so
# nothing sets the UTF-8 flag and the raw handle stays warning-free.)

for my $record (@records) {
  printf {$out} "%s\t%d\t%s\n", @$record;
}

close $out
  or die "cannot close $manifest_out: $!\n";

my $html_pages = grep { /\.html$/ } @pages;
my $robots     = grep { $_ eq 'robots.txt' } @pages;
printf "wrote %s: %d pages (%d *.html, %d robots.txt), %d bytes, captured from tree %s\n",
  $manifest_out, scalar(@pages), $html_pages, $robots, -s $manifest_out, $tree_root;

sub usage {
  warn "usage: capture-manifest.pl [--regen] <tree-root> <manifest-out>\n";
  exit 2;
}
