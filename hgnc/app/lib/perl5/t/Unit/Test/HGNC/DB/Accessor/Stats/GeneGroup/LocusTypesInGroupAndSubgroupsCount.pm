package Test::HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupAndSubgroupsCount;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupAndSubgroupsCount;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupAndSubgroupsCount' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['locus_type', 'count'],
    ['gene with protein product', 3],
    ['pseudogene', 1]
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));  
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id locus_type_counts);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the ID correctly';
}

sub test_locus_type_counts {
  my $test = shift;
  my $counts = $test->mock_class->locus_type_counts;
  throws_ok {$test->mock_class->locus_type_counts({a => 'b'})} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $counts, {
    locusTypes => [{
      locusType => 'gene with protein product',
      count => 3
    }, {
      locusType => 'pseudogene',
      count => 1
    }],
    total => 4
  }, 'retrieve the counts information correctly';
}

1;