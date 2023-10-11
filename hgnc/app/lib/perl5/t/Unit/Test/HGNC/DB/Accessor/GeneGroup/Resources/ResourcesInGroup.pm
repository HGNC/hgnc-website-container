package Test::HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(name url)],
    ['WIBBLE', 'http://www.wibble.org'],
    ['WOBBLE', 'http://www.wobble.org']
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id resources);
};

sub test_sql {
  my $test = shift;
  my $bool = $test->mock_class->sql =~ m/select/i;
  ok $bool, 'should return the sql';
  throws_ok {$test->mock_class->sql('wibble')} qr/read-only\saccessor/, 'should not act as a setter';
}

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_resources {
  my $test = shift;
  my $resources = $test->mock_class->resources;
  isa_ok $resources, 'ARRAY', 'the reference returned';
  throws_ok {$test->mock_class->resources([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $resources, [{
    name => 'WIBBLE',
    url => 'http://www.wibble.org'
  }, {
    name => 'WOBBLE',
    url => 'http://www.wobble.org'
  }], 'should create the correct ArrayRef';
}

1;