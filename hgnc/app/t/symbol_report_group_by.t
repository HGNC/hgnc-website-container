#!/usr/bin/env perl
#
# GROUP-BY compliance regression test (F4 Task 1, .ai/specs/
# f4-partial-group-by-root-fix-mask-removal.md): both symbol-report
# accessors must execute their real SQL under an enforced
# ONLY_FULL_GROUP_BY session — the sql_mode mysql:8.0 serves by
# default and Connection.pm::_set_dbh currently masks per session
# (F3 Task 0.5) because ReportBySymbol's outer GROUP BY is partial
# (selects non-aggregated pub_hgnc columns it does not group by).
#
# Honest framing: this test pins the TARGET state of the F4 root fix
# before it is implemented, so today it legitimately FAILS
# in-container on the ReportBySymbol leg (DBD ERROR 1055 /
# sql_mode=only_full_group_by) — that RED is Task 1's deliverable;
# Task 2's comprehensive GROUP BY turns this leg green. ReportById
# already names every non-aggregated select column in its GROUP BY
# (compliance of record) and must keep passing — if it ever fails
# here, that is a spec-flaw finding to stop-and-report, never drift
# to paper over.
#
# Control point: the shared HGNC::DB::Connection is built here and
# ONLY_FULL_GROUP_BY is re-added to ITS session only (CONCAT append —
# session-scoped and idempotent; MySQL ignores a duplicate mode entry
# in the list). Passing it explicitly as db_connection bypasses the
# accessor role's default-constructed connection (HGNC::DB::Accessor
# default-constructs one, whose _set_dbh drops the mode while the
# Task 0.5 mask exists), and keeps working unchanged once the mask is
# removed (Task 3) and server-default enforcement governs.
#
# Env-gating follows t/sql_mode.t: the DB legs run only where the DB
# is reachable the way the CGI reaches it (DBD::mysql plus the DB_* /
# suffix environment — provided inside the webserver-dev container,
# e.g. `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc/app &&
# prove -lv t/symbol_report_group_by.t'`) and skip elsewhere, exactly
# as t/sql_mode.t skips its session pin.
use strict;
use warnings;
use FindBin qw($Bin);
use lib "$Bin/../lib/perl5";

use Test::More;

my @needed = qw(DB_HOST DB_PORT DB_USER DB_PASS HGNC_DATA_SUFFIX);
my @missing = grep { !defined $ENV{$_} || $ENV{$_} eq '' } @needed;
my ( $conn, $err );
if (@missing) {
  $err = 'DB environment not set: ' . join( ', ', @missing );
}
else {
  eval {
    require HGNC::DB::Connection;
    require HGNC::DB::Accessor::Gene::ReportBySymbol;
    require HGNC::DB::Accessor::Gene::ReportById;
    # Exactly the connection HGNC::DB::Accessor default-constructs
    # for every accessor session; BUILD -> _set_dbh has applied the
    # Task 0.5 mask on the way in, so re-add the mode to THIS session.
    $conn = HGNC::DB::Connection->new( db => 'g4public' );
    $conn->dbh->do(
      q{SET SESSION sql_mode = CONCAT(@@SESSION.sql_mode, ',ONLY_FULL_GROUP_BY')}
    );
    1;
  } or do { $err = $@ };
}

subtest 'ReportBySymbol: real SQL under enforced ONLY_FULL_GROUP_BY' => sub {
  SKIP: {
    if ( defined $err ) {
      ( my $why = "DB not reachable from this environment ($err)" ) =~ s/\s+/ /g;
      skip $why, 2;
    }
    my $report = eval {
      HGNC::DB::Accessor::Gene::ReportBySymbol->new(
        symbol        => 'TP53',
        db_connection => $conn,
      )->report;
    };
    if ( my $error = $@ ) {
      # RaiseError => 1 on the shared dbh, so a mode violation dies
      # here (ERROR 1055); keep the DBI text in the diagnostics so
      # the failure is attributable at a glance.
      fail "ReportBySymbol->report died under enforced ONLY_FULL_GROUP_BY: $error";
    }
    else {
      isa_ok $report, 'HGNC::Report::Gene', 'ReportBySymbol->report';
      is $report->hgnc_id, 'HGNC:11998',
        'ReportBySymbol(TP53) reports the same gene as HGNC:11998';
    }
  }
};

subtest 'ReportById: real SQL under enforced ONLY_FULL_GROUP_BY' => sub {
  SKIP: {
    if ( defined $err ) {
      ( my $why = "DB not reachable from this environment ($err)" ) =~ s/\s+/ /g;
      skip $why, 2;
    }
    my $report = eval {
      HGNC::DB::Accessor::Gene::ReportById->new(
        id            => 11998,
        db_connection => $conn,
      )->report;
    };
    if ( my $error = $@ ) {
      fail "ReportById->report died under enforced ONLY_FULL_GROUP_BY: $error";
    }
    else {
      isa_ok $report, 'HGNC::Report::Gene', 'ReportById->report';
      is $report->hgnc_id, 'HGNC:11998',
        'ReportById(11998) round-trips HGNC:11998';
    }
  }
};

done_testing;
