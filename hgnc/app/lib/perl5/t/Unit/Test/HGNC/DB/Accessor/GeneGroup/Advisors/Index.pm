package Test::HGNC::DB::Accessor::GeneGroup::Advisors::Index;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Advisors::Index;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Advisors::Index' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(family_id family root_symbol name address url)],
    [
      1, 'WIBBLE', 'WBL', 'Dr Wibble', 'From Wibblington', 'http:://www.wibble.org/wibble'
    ],
    [
      1, 'WIBBLE', 'WBL', 'Dr Wobble', 'From Wobblington', 'http:://www.wobble.org/wobble'
    ],
    [
      2, 'WOBBLE', 'WOBL', 'Dr Wobble', 'From Wobblington', 'http:://www.wobble.org/wobble'
    ],
  ];
  $test->mock_class( $test->class_name->new({
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(all_genegroup_advisors);
};

sub test_all_genegroup_advisors {
  my $test = shift;
  my $advisors = $test->mock_class->all_genegroup_advisors;
  isa_ok $advisors, 'ARRAY', 'the reference returned';
  throws_ok {$test->mock_class->all_genegroup_advisors([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $advisors, [{
    groupID => 1,
    groupName => 'WIBBLE',
    groupAbbrev => 'WBL',
    advisors => [{
      name => 'Dr Wibble',
      address => 'From Wibblington',
      url => 'http:://www.wibble.org/wibble'
    }, {
      name => 'Dr Wobble',
      address => 'From Wobblington',
      url => 'http:://www.wobble.org/wobble'
    }]
  }, {
    groupID => 2,
    groupName => 'WOBBLE',
    groupAbbrev => 'WOBL',
    advisors => [{
      name => 'Dr Wobble',
      address => 'From Wobblington',
      url => 'http:://www.wobble.org/wobble'
    }]
  }], 'should create the correct ArrayRef';
}

1;