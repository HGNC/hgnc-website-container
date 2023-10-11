package Test::HGNC::DB::Accessor::GeneGroup::GroupConnections;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::Report::Gene;
use HGNC::DB::Accessor::GeneGroup::GroupConnections;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::GroupConnections' );
}

after 'test_setup' => sub {
  my $test = shift;
  
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['id', 'name',                         'level', 'link'],
    [16,	 'Cadherins',                    -1,	    16],
    [19,	 'Protocadherins',               0,	      16],
    [19,	 'Protocadherins',               0,	      19],
    [20,	 'Clustered protocadherins',     1,     	19],
    [21,	 'Non-clustered protocadherins', 1,       19],
    [20,	 'Clustered protocadherins',     1,       20],
    [21,	 'Non-clustered protocadherins', 1,       21]
  ];

  $test->mock_class( $test->class_name->new({
    id => '1',
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id connections check_level);
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_connections {
  my $test = shift;
  my $exp_groups = [[{
    'link' => [16],
    'level' => -1,
    'name' => 'Cadherins',
    'id' => 16
  }],
  [{
    'link' => [16],
    'level' => 0,
    'name' => 'Protocadherins',
    'id' => 19
  }],
  [{
    'link' => [19],
    'level' => 1,
    'name' => 'Clustered protocadherins',
    'id' => 20
  },{
    'link' => [19],
    'level' => 1,
    'name' => 'Non-clustered protocadherins',
    'id' => 21
  }]];

  my $connections = $test->mock_class->connections;
  isa_ok $connections, 'ARRAY', 'stored connections';
  throws_ok {$test->mock_class->connections([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $connections, $exp_groups, 'should have the correct connections';
}

sub test_check_level {
  my $test = shift;
  my $prev = [{
    'link' => [16],
    'level' => 0,
    'name' => 'Protocadherins',
    'id' => 19
  }];
  
  my $current = [{
    'link' => [19],
    'level' => 1,
    'name' => 'Clustered protocadherins',
    'id' => 20
  },{
    'link' => [19],
    'level' => 1,
    'name' => 'Non-clustered protocadherins',
    'id' => 21
  }];

  my $expected = [{
    'link' => [16],
    'level' => 0,
    'name' => 'Protocadherins',
    'id' => 19
  }];
  my $res = HGNC::DB::Accessor::GeneGroup::GroupConnections::check_level($prev, $current);
  cmp_deeply $res, $expected, 'should have a working check_level class method';
}

1;