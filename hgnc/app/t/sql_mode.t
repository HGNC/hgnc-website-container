#!/usr/bin/env perl
#
# Regression PIN (F3 Task 5, gate round-1 TE P2): a session built the
# way the DB accessors build one — HGNC::DB::Connection->new(db =>
# 'g4public'), the shared default every accessor connects through
# (HGNC::DB::Accessor) — must carry a session sql_mode that EXCLUDES
# ONLY_FULL_GROUP_BY. Task 0.5 masks ONLY_FULL_GROUP_BY per session
# because the symbol-report CGI SQL (ReportBySymbol/ReportById)
# selects non-aggregated pub_hgnc columns under a partial GROUP BY;
# until that root defect is fixed and the mask removed together with
# it (tasks.md Carry-in backlog item 4), the mask must not drift away
# silently.
#
# Honest framing of record (F0 P2-2 precedent): this is a PIN of
# already-shipped behavior (Task 0.5) — its RED is degenerate (green
# on arrival); recorded as a pin, never claimed as a TDD cycle.
#
# DB reachability follows the existing t/*.t convention (captcha_form.t:
# "the textual pin runs everywhere, the behavioural check when the deps
# are loadable"):
#   - the source-level pin (captcha_env_wiring.t style) runs on every
#     host, so the central prove gate guards the mask's presence even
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

subtest 'source pin: connect path masks ONLY_FULL_GROUP_BY per session' => sub {
  my $source = slurp($connection_file);
  # Anchored to the start of a code line so a commented-out (or
  # stringified) copy of the statement cannot satisfy the pin.
  like $source,
    qr/^\s*\$dbh->do\("SET SESSION sql_mode = \(SELECT REPLACE\(\\\@\\\@SESSION\.sql_mode, 'ONLY_FULL_GROUP_BY', ''\)\)"\);/m,
    'Connection.pm _set_dbh still drops ONLY_FULL_GROUP_BY from the session sql_mode (Task 0.5 mask)';
};

subtest 'session pin: accessor-built g4public session excludes ONLY_FULL_GROUP_BY' => sub {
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
      # connects, so _set_dbh applies the session mask on the way in.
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
    unlike $mode, qr/ONLY_FULL_GROUP_BY/,
      'session built the way the accessors build one (g4public) excludes ONLY_FULL_GROUP_BY';
  }
};

done_testing;
