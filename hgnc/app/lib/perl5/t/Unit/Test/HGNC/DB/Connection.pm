package Test::HGNC::DB::Connection;

use Test::Class::Moose;
use HGNC::DB::Connection;
use Module::Spy;
use DBD::Mock qw(Pool);
use DBI;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Connection' );
  has 'mock_dbh' => (is => 'rw', isa => 'DBI::db');
  has 'dbi_spy' => (is => 'rw');
}

sub test_setup {
  my $test = shift;
  my $dbh = DBI->connect( 'DBI:Mock:', '', '' )
    || die "Cannot create handle: $DBI::errstr\n";
  $test->mock_dbh($dbh);
  my $spy = spy_on('DBI', 'connect');
  $spy->and_returns($dbh);
  $test->dbi_spy($spy);
  $test->mock_class( HGNC::DB::Connection->new({db => 'genew'}));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(new dbh);
  ok my $mock = $test->mock_class, 'We should have a HGNC::DB::Connection';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_dbh {
  my $test = shift;
  ok $test->mock_class->_has_dbh, 'has dbh';
  throws_ok {$test->mock_class->dbh($test->mock_dbh)} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->dbh, 'DBI::db', 'object';
}

sub test_connected_to {
  my $test = shift;
  throws_ok {$test->mock_class->dbh($test->mock_dbh)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->connected_to, 'genew', 'should store the correct db name';
}

sub test_db {
  my $test = shift;
  is $test->mock_class->db, 'genew', 'should store the correct db name';
}

sub test_ping {
  my $test = shift;
  ok $test->mock_class->ping('genew'), 'Should say db connected';
}

sub test_connect {
  my $test = shift;
  my $spy = spy_on($test->mock_class, 'connect');
  $spy->and_call_through();
  $test->mock_class->connect('wibble');
  ok $spy->called, 'Connect called sucessfully';
  is $test->mock_class->connected_to, 'wibble', 'Would create a dbh';
  ok $test->dbi_spy->called, 'DBI connect was called sucessfully';
}

sub test_set_dbh {
  my $test = shift;
  ok $test->mock_class->_set_dbh('wibble'), 'called ok';
  isa_ok $test->mock_class->dbh, 'DBI::db', 'object';
  is $test->mock_class->connected_to, 'wibble', 'connected to correct db';
}

1;