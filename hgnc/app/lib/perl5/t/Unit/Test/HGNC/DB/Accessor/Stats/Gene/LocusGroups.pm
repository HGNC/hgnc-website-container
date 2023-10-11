package Test::HGNC::DB::Accessor::Stats::Gene::LocusGroups;

use Test::Class::Moose;
use Module::Spy qw(spy_on);
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Stats::Gene::LocusGroups;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Stats::Gene::LocusGroups' );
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
    db_connection => $test->mock_db_con
  }));  
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(counts _group_order _get_data);
};

sub test_get_data {
  my $test = shift;
  cmp_deeply $test->mock_class->_get_data, [
    {
      locus_group => 'protein-coding gene',
      locus_type => 'gene with protein product',
      count_type => 19022
    },{
      locus_group => 'pseudogene',
      locus_type => 'T cell receptor pseudogene',
      count_type => 34
    },{
      locus_group => 'pseudogene',
      locus_type => 'immunoglobulin pseudogene',
      count_type => 203
    },{
      locus_group => 'pseudogene',
      locus_type => 'pseudogene',
      count_type => 12811
    }
  ], 'retrieved the data correctly';
}

sub test_group_order {
  my $test = shift;
  throws_ok {$test->mock_class->_group_order(['a'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->_group_order, [
    'protein-coding gene',
    'non-coding RNA',
    'phenotype',
    'pseudogene',
    'other'
  ], 'retrieved the _group order correctly and is constant';
}

sub test_counts {
  my $test = shift;
  my $group_order_spy = spy_on($test->mock_class, '_group_order');
  my $get_data_spy = spy_on($test->mock_class, '_get_data');
  $group_order_spy->and_call_through;
  $get_data_spy->and_call_through;

  my $counts = $test->mock_class->counts;
  ok $group_order_spy->called, 'correctly calls _group_order';
  ok $get_data_spy->called, 'correctly calls _get_data';
  throws_ok {$test->mock_class->counts({a => 'b'})} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $counts, {
    groups => [{
      count => 19022,
      group => 'protein-coding gene',
      types => [{
        type => 'gene with protein product',
        count => 19022
      }]
    },{
      count => 13048,
      group => 'pseudogene',
      types => [
        {
          type => 'T cell receptor pseudogene',
          count => 34
        },{
          type => 'immunoglobulin pseudogene',
          count => 203
        },{
          type => 'pseudogene',
          count => 12811
        }
      ]
    }],
    total => 32070
  }, 'retrieve the counts information correctly';
}

1;