package Test::HGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(
      gd_hgnc_id        gd_app_sym     gd_app_name  gd_prev_sym  gd_aliases
      gd_pub_chrom_map  gd_locus_type  name         id           custom_sort
    )],
    [
      1,                'WBL1',        'WIBBLE 1', 'WBL, W1',    'WBBL, WBLL',
      'X',              'Gene',        'WIBBLES',  1,            'B'
    ],
    [
      2,                'WBL2',        'WIBBLE 2', 'WBL2, W2',   'WBBL2, WBLL2',
      'Y',              'Gene',        'WIBBLES',  1,            'A'
    ]
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id genes);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_genes {
  my $test = shift;
  $test->mock_class->db_connection->dbh->{mock_add_resultset} = {
    sql     => $test->mock_class->sql,
    results => [
      [qw(
        gd_hgnc_id        gd_app_sym     gd_app_name  gd_prev_sym  gd_aliases
        gd_pub_chrom_map  gd_locus_type  name         id           custom_sort
      )],
      [
        1,                'WBL1',        'WIBBLE 1', 'WBL, W1',    'WBBL, WBLL',
        'X',              'Gene',        'WIBBLES',  1,            'B'
      ],
      [
        2,                'WBL2',        'WIBBLE 2', 'WBL2, W2',   'WBBL2, WBLL2',
        'Y',              'Gene',        'WIBBLES',  1,            'A'
      ]
    ]
  };
  my $genes = $test->mock_class->genes;
  isa_ok $genes, 'ARRAY', 'the reference returned';
  throws_ok {$test->mock_class->genes([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $genes, [{
    'locusType' => 'Gene',
    'customSort' => 'A',
    'approvedSymbol' => 'WBL2',
    'previousSymbols' => [{
      'symbol' => 'WBL2'
    }, {
      'symbol' => 'W2'
    }],
    'hgncID' => 2,
    'synonymSymbols' => [{
      'symbol' => 'WBBL2'
    },
    {
      'symbol' => 'WBLL2'
    }],
    'chromosome' => 'Y',
    'groupID' => 1,
    'groupName' => 'WIBBLES',
    'approvedName' => 'WIBBLE 2'
  }, {
    'locusType' => 'Gene',
    'customSort' => 'B',
    'approvedSymbol' => 'WBL1',
    'previousSymbols' => [{
      'symbol' => 'WBL'
    }, {
      'symbol' => 'W1'
    }],
    'hgncID' => 1,
    'synonymSymbols' => [{
      'symbol' => 'WBBL'
    },
    {
      'symbol' => 'WBLL'
    }],
    'chromosome' => 'X',
    'groupID' => 1,
    'groupName' => 'WIBBLES',
    'approvedName' => 'WIBBLE 1'
  }], 'should create the correct ArrayRef';
}

1;