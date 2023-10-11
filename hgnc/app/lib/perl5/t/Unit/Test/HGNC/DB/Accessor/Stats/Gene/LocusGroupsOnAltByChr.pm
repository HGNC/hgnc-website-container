package Test::HGNC::DB::Accessor::Stats::Gene::LocusGroupsOnAltByChr;

use Test::Class::Moose extends => 'Test::HGNC::DB::Accessor::Stats::Gene::LocusGroupsByChr';
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Stats::Gene::LocusGroupsByChr;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Stats::Gene::LocusGroupsOnAltByChr' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['locus_group', 'locus_type', 'count_type'],
    ['protein-coding gene', 'gene with protein product', 19022],
    ['pseudogene', 'T cell receptor pseudogene', 34],
    ['pseudogene', 'immunoglobulin pseudogene', 203],
    ['pseudogene', 'pseudogene', 12811]
  ];
  $test->mock_class( $test->class_name->new({
    chr => 1,
    db_connection => $test->mock_db_con
  }));  
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(counts _group_order _get_data);
};

1;