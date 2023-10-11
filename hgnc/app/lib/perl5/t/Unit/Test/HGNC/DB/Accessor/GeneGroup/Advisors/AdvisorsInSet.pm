package Test::HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(name address url)],
    [
      'Dr Wibble', 'From Wibblington', 'http:://www.wibble.org/wibble',
    ]
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id advisors);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_advisors {
  my $test = shift;
  my $advisors = $test->mock_class->advisors;
  isa_ok $advisors, 'ARRAY', 'the reference returned';
  throws_ok {$test->mock_class->advisors({})} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $advisors, [{
    'name' => 'Dr Wibble',
    'address' => 'From Wibblington',
    'url' => 'http:://www.wibble.org/wibble'
  }], 'should create the correct ArrayRef';
}

1;