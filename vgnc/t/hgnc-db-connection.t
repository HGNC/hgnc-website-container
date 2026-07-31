use strict;
use warnings;

use Test::More;
use lib 'app/lib/perl5';

use HGNC::DB::Connection;

is(
  HGNC::DB::Connection->_latest_dated_database_for_prefix(
    'g4public',
    [ qw(g4public_2019_03_14 g4public_2026_07_28 g4public_2024_12_31) ],
  ),
  'g4public_2026_07_28',
  'selects the latest dated g4public database',
);

is(
  HGNC::DB::Connection->_resolve_database_name_from_list(
    'g4public',
    'g4public_2019_03_14',
    [ qw(g4public_2019_03_14 g4public_2026_07_28) ],
  ),
  'g4public_2026_07_28',
  'prefers latest available g4public database over configured suffix when no readiness metrics are provided',
);

is(
  HGNC::DB::Connection->_resolve_database_name_from_list(
    'g4public',
    'g4public_2019_03_14',
    [ qw(g4public_2026_08_01 g4public_2026_07_28) ],
    {
      g4public_2026_08_01 => {
        pub_hgnc       => 10000,
        hcop_orthologs => 200000,
      },
      g4public_2026_07_28 => {
        pub_hgnc       => 52095,
        hcop_orthologs => 919551,
      },
    },
  ),
  'g4public_2026_07_28',
  'skips the newest snapshot when guard-table row estimates are far lower than the previous snapshot',
);

is(
  HGNC::DB::Connection->_resolve_database_name_from_list(
    'g4public',
    'g4public',
    [ qw(g4public g4public_2026_07_31 g4public_2026_07_28) ],
    {
      g4public_2026_07_31 => {
        pub_hgnc       => 10,
        hcop_orthologs => 20,
      },
    },
  ),
  'g4public_2026_07_28',
  'falls back to previous dated snapshot when configured g4public suffix is missing and newest snapshot is not ready',
);

is(
  HGNC::DB::Connection->_resolve_database_name_from_list(
    'g4public',
    'g4public_2026_07_28',
    [ qw(g4public) ],
  ),
  'g4public_2026_07_28',
  'never falls back to bare g4public when configured snapshot suffix is present',
);

is(
  HGNC::DB::Connection->_resolve_database_name_from_list(
    'g4public',
    'g4public_2019_03_14',
    [ qw(g4public_2026_08_01 g4public_2026_07_28) ],
    {
      g4public_2026_08_01 => {
        pub_hgnc       => 54000,
        hcop_orthologs => 930000,
      },
      g4public_2026_07_28 => {
        pub_hgnc       => 52095,
        hcop_orthologs => 919551,
      },
    },
  ),
  'g4public_2026_08_01',
  'accepts the newest snapshot when guard-table row estimates are close to the previous snapshot',
);

is(
  HGNC::DB::Connection->_resolve_database_name_from_list(
    'vgnc_public',
    'vgnc_public',
    [ qw(vgnc_public g4public_2026_07_28) ],
  ),
  'vgnc_public',
  'keeps configured db name for non-HGNC snapshot databases',
);

# ----------------------------------------------------------------------
# Suffix resolution: _configured_db_name must honour the configured date
# suffix regardless of which server_config shape it runs against.
# A lightweight connection overrides server_config so this can be
# exercised without a database (BUILD/connect never run).
# ----------------------------------------------------------------------
{
  package T::Conn;
  our @ISA = ('HGNC::DB::Connection');
  our $CFG;
  sub new     { bless {}, shift }
  sub server_config { $T::Conn::CFG }
}

# VGNC-style config: NO dedicated 'vgnc' block, the suffix lives under
# {db} (mirrors VGNC::Servable::Config). Regression for the bare
# "vgnc_public" connection seen on the VGNC server.
$T::Conn::CFG = {
  db => { db_suffix => '_2026_07_28' },
};
is(
  T::Conn->new->_configured_db_name('vgnc_public'),
  'vgnc_public_2026_07_28',
  'vgnc_public applies {db}->{db_suffix} when no {vgnc} block exists (VGNC server config)',
);

# HGNC-style config: a dedicated 'vgnc' block carries the VGNC suffix.
# Existing behaviour (prefer the dedicated block) must be preserved.
$T::Conn::CFG = {
  db   => { db_suffix => '_hgnc_suffix' },
  vgnc => { db_suffix => '_vgnc_suffix' },
};
is(
  T::Conn->new->_configured_db_name('vgnc_public'),
  'vgnc_public_vgnc_suffix',
  'vgnc_public prefers {vgnc}->{db_suffix} when the block exists (HGNC server config)',
);
is(
  T::Conn->new->_configured_db_name('g4public'),
  'g4public_hgnc_suffix',
  'g4public always resolves from {db}->{db_suffix}',
);


{
  package T::DynamicConn;
  our @ISA = ('HGNC::DB::Connection');
  our $CFG;
  our $DATABASE_NAMES;
  our $SNAPSHOT_METRICS;

  sub new { bless {}, shift }
  sub server_config { $T::DynamicConn::CFG }
  sub _list_databases { $T::DynamicConn::DATABASE_NAMES }
  sub _snapshot_metrics_for_databases { $T::DynamicConn::SNAPSHOT_METRICS }
}

$T::DynamicConn::CFG = {
  db => {
    host      => 'unit-test-host',
    port      => 3306,
    db_suffix => '_2026_07_28',
  },
};

$T::DynamicConn::DATABASE_NAMES = [ qw(g4public_2026_07_31 g4public_2026_07_28) ];
$T::DynamicConn::SNAPSHOT_METRICS = {
  g4public_2026_07_31 => {
    pub_hgnc       => 10000,
    hcop_orthologs => 200000,
  },
  g4public_2026_07_28 => {
    pub_hgnc       => 52095,
    hcop_orthologs => 919551,
  },
};

is(
  T::DynamicConn->new->_resolve_true_db_name('g4public'),
  'g4public_2026_07_28',
  'first resolution uses current ready snapshot',
);

$T::DynamicConn::DATABASE_NAMES = [ qw(g4public_2026_08_01 g4public_2026_07_31 g4public_2026_07_28) ];
$T::DynamicConn::SNAPSHOT_METRICS = {
  g4public_2026_08_01 => {
    pub_hgnc       => 54000,
    hcop_orthologs => 930000,
  },
  g4public_2026_07_31 => {
    pub_hgnc       => 10000,
    hcop_orthologs => 200000,
  },
  g4public_2026_07_28 => {
    pub_hgnc       => 52095,
    hcop_orthologs => 919551,
  },
};

is(
  T::DynamicConn->new->_resolve_true_db_name('g4public'),
  'g4public_2026_08_01',
  'g4public resolution is dynamic across calls and does not stick to a cached snapshot',
);

done_testing;
