package Test::HGNC::DB::Accessor;

use Test::Class::Moose::Role;
use Module::Spy;
use HGNC::DB::Connection;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_db_con' => ( is => 'rw', isa => 'HGNC::DB::Connection' );
};

sub test_setup {
  my $test = shift;
  my $dbh = DBI->connect( 'DBI:Mock:', '', '' )
    || die "Cannot create handle: $DBI::errstr\n";

  $dbh->{mock_rs}{ordered} = [];
  $dbh->{mock_rs}{named} = {};  
  my $dbCon = HGNC::DB::Connection->new({db => 'TEST'});
  $dbCon->{dbh} = $dbh;
  $test->mock_db_con($dbCon);
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(new db_connection sql);
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_db_connection {
  my $test = shift;
  my $spy = spy_on('HGNC::DB::Connection', 'connect');
  $spy->and_returns(sub {return shift});
  isa_ok $test->mock_class->db_connection, 'HGNC::DB::Connection', 'the stored object';
  throws_ok {$test->mock_class->db_connection(HGNC::DB::Connection->new({db => 'genew'}))} qr/read-only\saccessor/, 'should throw an error if ro accessor is used set rather than get';
}

sub test_sql {
  my $test = shift;
  my $bool = $test->mock_class->sql =~ m/select/i;
  ok $bool, 'should return the sql';
  throws_ok {$test->mock_class->sql('wibble')} qr/read-only\saccessor/, 'should not act as a setter';
}

1;