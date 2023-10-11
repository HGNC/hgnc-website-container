package Test::HGNC::DB::Accessor::GeneGroup::Index;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::Report::Gene;
use HGNC::DB::Accessor::GeneGroup::Index;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Index' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['family_id', 'family', 'root_symbol'],
    [1,           'Wibble', 'WBL']
  ];
  $test->mock_class( $test->class_name->new({
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(all_genegroup);
};

sub test_all_genegroup {
  my $test = shift;
  my $all_genegroup = $test->mock_class->all_genegroup;
  isa_ok $all_genegroup, 'ARRAY', 'stored all genegroup';
  throws_ok {$test->mock_class->all_genegroup({})} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $all_genegroup, [{
    'rootSymbol' => 'WBL',
    'groupID' => 1,
    'groupName' => 'Wibble'
  }], 'should create the correct ArrayRef';
}

1;