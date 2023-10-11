package Test::HGNC::DB::Accessor::Gene::SymbolCheckGenes;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Gene::SymbolCheckGenes;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Gene::SymbolCheckGenes' );
}

after 'test_setup' => sub {
  my $test = shift;
  
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['gd_hgnc_id', 'gd_app_sym', 'gd_prev_sym', 'gd_aliases', 'gd_pub_chrom_map', 'gd_app_name', 'gd_status'],
    [1,            'WBL1',       'WBL',         'wib',        'Xp1',              'Wibble 1',    'Approved']
  ];
  
  $test->mock_class( $test->class_name->new({
    case => 'insensitive',
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(case genes);
};

sub test_case {
  my $test = shift;
  throws_ok {$test->mock_class->case('sensitive')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->case, 'insensitive', 'retrieved the case correctly';
}

sub test_genes {
  my $test = shift;
  my $genes = $test->mock_class->genes;
  isa_ok $genes, 'HASH', 'stored genes';
  throws_ok {$test->mock_class->genes({})} qr/read-only\saccessor/, 'should not act as a setter';
}

1;