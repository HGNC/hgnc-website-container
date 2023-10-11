package Test::HGNC::DB::Accessor::Stats::DBLastUpdated;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::HCOP::Symbols;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Stats::DBLastUpdated' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [['ls_date'],['20010101']];
  $test->mock_class( $test->class_name->new({
    db_connection => $test->mock_db_con
  }));  
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(date);
};

sub test_date {
  my $test = shift;
  cmp_deeply $test->mock_class->date, '20010101', 'returns the correct date';
  throws_ok {$test->mock_class->date('20170411')} qr/read-only\saccessor/, 'should not act as a setter';
}

1;