#!/usr/bin/env perl
#
# Enforcement-return PIN (F4 Task 3, inverted from F3 Task 5): the
# Task 0.5 ONLY_FULL_GROUP_BY session mask is GONE from the shared
# connect path, the symbol-report accessors' SQL is compliant under
# the mode (F4 Tasks 1-2: t/symbol_report_group_by.t executes the
# real SQL under an enforced ONLY_FULL_GROUP_BY session), and the
# server-default sql_mode (mysql:8.0 default, which includes
# ONLY_FULL_GROUP_BY) governs every accessor session again — so the
# dev stack catches this SQL class at the source. A session built
# the way the DB accessors build one —
# HGNC::DB::Connection->new(db => 'g4public'), the shared default
# every accessor connects through (HGNC::DB::Accessor) — must now
# INCLUDE ONLY_FULL_GROUP_BY.
#
# Honest framing of record (F0 P2-2 precedent): this is an INVERTED
# pin — its RED asserts the target state against the pre-removal
# state (mask still live), and is observed failing for that reason
# before the removal lands; it is a pin of the enforcement-return,
# never claimed as a discovery-style TDD cycle.
#
# DB reachability follows the existing t/*.t convention (captcha_form.t:
# "the textual pin runs everywhere, the behavioural check when the deps
# are loadable"):
#   - the source-level pin (captcha_env_wiring.t style) runs on every
#     host, so the central prove gate guards the mask's absence even
#     where DBD::mysql is not installed;
#   - the live session check runs only where the DB is reachable the
#     way the CGI reaches it (DBD::mysql plus the DB_* / suffix
#     environment — provided inside the webserver-dev container, e.g.
#     `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc/app &&
#     prove -l t/sql_mode.t'`) and skips elsewhere, exactly as
#     captcha_form.t skips its container-only Email::Valid /
#     HGNC::Mailer behavioural checks.
use strict;
use warnings;
use FindBin qw($Bin);
use lib "$Bin/../lib/perl5";

use Test::More;

my $connection_file = "$Bin/../lib/perl5/HGNC/DB/Connection.pm";

sub slurp {
  my ($path) = @_;
  open my $fh, '<', $path or die "cannot read $path: $!";
  my $content = do { local $/; <$fh> };
  close $fh;
  return $content;
}

subtest 'source pin: connect path no longer masks ONLY_FULL_GROUP_BY' => sub {
  my $source = slurp($connection_file);
  # Anchored to the start of a line (any single-line prefix, no
  # newline crossed) so a commented-out or stringified copy of the
  # mask statement still FAILS this pin — only real removal passes.
  unlike $source,
    qr/^[^\n]*SET SESSION sql_mode = \(SELECT REPLACE\(\\\@\\\@SESSION\.sql_mode, 'ONLY_FULL_GROUP_BY', ''\)\)/m,
    'Connection.pm _set_dbh no longer drops ONLY_FULL_GROUP_BY from the session sql_mode (F4 Task 3 mask removal)';
};

subtest 'session pin: accessor-built g4public session includes ONLY_FULL_GROUP_BY' => sub {
  my @needed = qw(DB_HOST DB_PORT DB_USER DB_PASS HGNC_DATA_SUFFIX);
  my @missing = grep { !defined $ENV{$_} || $ENV{$_} eq '' } @needed;
  my ( $conn, $err );
  if (@missing) {
    $err = 'DB environment not set: ' . join( ', ', @missing );
  }
  else {
    eval {
      require HGNC::DB::Connection;
      # Exactly what HGNC::DB::Accessor default-constructs; BUILD
      # connects, so _set_dbh governs the session mode on the way in.
      $conn = HGNC::DB::Connection->new( db => 'g4public' );
      1;
    } or do { $err = $@ };
  }
  SKIP: {
    if ( defined $err ) {
      ( my $why = "DB not reachable from this environment ($err)" ) =~ s/\s+/ /g;
      skip $why, 1;
    }
    my ($mode) = @{ $conn->dbh->selectcol_arrayref('SELECT @@SESSION.sql_mode') };
    like $mode, qr/ONLY_FULL_GROUP_BY/,
      'session built the way the accessors build one (g4public) includes ONLY_FULL_GROUP_BY';
  }
};

done_testing;
