#!/usr/bin/env perl
#
# GROUP-BY compliance regression test (F4 Task 1, .ai/specs/
# f4-partial-group-by-root-fix-mask-removal.md): both symbol-report
# accessors must execute their real SQL under an enforced
# ONLY_FULL_GROUP_BY session. GREEN GATE: scripts/stack-proof.sh
# runs prove -l t/*.t inside the webserver-dev container (its
# check_prove_incontainer leg), so this suite must be green
# in-container; t/sql_mode.t's inverted source pin holds the mask
# absent. History (F4, complete): Task 1 delivered the RED — the
# ReportBySymbol leg died DBD ERROR 1055 / sql_mode=only_full_group_by
# under the enforced session (its outer GROUP BY was partial —
# non-aggregated pub_hgnc columns it did not group by); Task 2's
# comprehensive GROUP BY in ReportBySymbol.pm (every non-aggregated
# select column named) turned that leg green; Task 3 removed the
# Connection.pm::_set_dbh SET SESSION sql_mode mask (the F3 Task 0.5
# per-session workaround), so the server default (mysql:8.0, which
# includes ONLY_FULL_GROUP_BY) governs every accessor session again.
#
# ReportById already names every non-aggregated select column in its
# GROUP BY (compliance of record) and must keep passing — if it ever
# fails here, that is a spec-flaw finding to stop-and-report, never
# drift to paper over.
#
# Control point: the shared HGNC::DB::Connection is built here and
# ONLY_FULL_GROUP_BY is re-added to ITS session only (CONCAT append —
# session-scoped and idempotent; MySQL ignores a duplicate mode entry
# in the list). Passing it explicitly as db_connection bypasses the
# accessor role's default-constructed connection (HGNC::DB::Accessor
# default-constructs one), so the test enforces the mode itself
# instead of trusting the connect path's session mode; this control
# point kept working unchanged when the mask was removed (Task 3)
# and server-default enforcement took over.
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
