package Test::HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [[qw(count)], [1]];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id count);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_count {
  my $test = shift;
  my $count = $test->mock_class->count;
  is $count, 1, 'return the correct count';
  throws_ok {$test->mock_class->count(2)} qr/read-only\saccessor/, 'should not act as a setter';
}

1;