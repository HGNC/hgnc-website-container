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

done_testing;
