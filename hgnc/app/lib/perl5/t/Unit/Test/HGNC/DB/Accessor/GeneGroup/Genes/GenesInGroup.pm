package Test::HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(
      hgncID      approvedSymbol    approvedName  status      previousSymbols
      synonyms    chromosome        locusType     ncbiGeneID  ensemblGeneID
      vegaGeneID  commonRootSymbol  groupName    groupID    customSort
    )],
    [
      1,                     'WBL1', 'WIBBLE 1', 'Approved', 'WBL, W1',
      'WBBL, WBLL',          'X',    'Gene',     534,        'ENSG000000000001',
      'OTTHUMG000000000001', 'WBL',  'WIBBLES',  1,          'B'
    ],
    [
      2,                     'WBL2', 'WIBBLE 2', 'Approved', 'WBL2, W2',
      'WBBL2, WBLL2',        'X',    'Gene',     535,        'ENSG000000000002',
      'OTTHUMG000000000002', 'WBL',  'WIBBLES',  1,          'A'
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
  my $genes = $test->mock_class->genes;
  isa_ok $genes, 'ARRAY', 'the reference returned';
  throws_ok {$test->mock_class->genes([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $genes, [{
    'locusType' => 'Gene',
    'status' => 'Approved',
    'vegaGeneID' => 'OTTHUMG000000000002',
    'customSort' => 'A',
    'approvedSymbol' => 'WBL2',
    'commonRootSymbol' => ['WBL'],
    'previousSymbols' => [{
      'symbol' => 'WBL2'
    }, {
      'symbol' => 'W2'
    }],
    'hgncID' => 2,
    'synonyms' => [{
      'symbol' => 'WBBL2'
    },
    {
      'symbol' => 'WBLL2'
    }],
    'chromosome' => 'X',
    'groupID' => 1,
    'ensemblGeneID' => 'ENSG000000000002',
    'groupName' => 'WIBBLES',
    'ncbiGeneID' => 535,
    'approvedName' => 'WIBBLE 2'
  }, {
    'locusType' => 'Gene',
    'status' => 'Approved',
    'vegaGeneID' => 'OTTHUMG000000000001',
    'customSort' => 'B',
    'approvedSymbol' => 'WBL1',
    'commonRootSymbol' => ['WBL'],
    'previousSymbols' => [{
      'symbol' => 'WBL'
    }, {
      'symbol' => 'W1'
    }],
    'hgncID' => 1,
    'synonyms' => [{
      'symbol' => 'WBBL'
    },
    {
      'symbol' => 'WBLL'
    }],
    'chromosome' => 'X',
    'groupID' => 1,
    'ensemblGeneID' => 'ENSG000000000001',
    'groupName' => 'WIBBLES',
    'ncbiGeneID' => 534,
    'approvedName' => 'WIBBLE 1'
  }], 'should create the correct ArrayRef';
}

1;