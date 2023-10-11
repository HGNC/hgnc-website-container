package Test::HGNC::DB::Accessor::Gene::ReportBySymbol;

use Test::Class::Moose;
use Module::Spy qw(spy_on);
use DBD::Mock qw(Pool);
use DBI;
use HGNC::Report::Gene;
use HGNC::DB::Accessor::Gene::ReportBySymbol;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Gene::ReportBySymbol' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [['symbol'], ['wbl']];
  $test->mock_class( $test->class_name->new({
    symbol => 'WBL',
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(new symbol report);
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
};

sub test_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->symbol('WBL1')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->symbol, 'WBL', 'retrieved the symbol correctly';
}

sub test_the_report {
  my $test = shift;
  my $sqlSpy = spy_on($test->mock_class, 'sql');
  $sqlSpy->and_call_through();
  $test->mock_class->db_connection->dbh->{mock_add_resultset} = {
    sql     => $test->mock_class->sql,
    results => [['symbol'], ['wbl']]
  };
  my $report = $test->mock_class->report;
  ok $sqlSpy->calls_any(), 'should use the SQL stored in the object';
  isa_ok $report, 'HGNC::Report::Gene', 'stored report';
  throws_ok {$test->mock_class->report({})} qr/read-only\saccessor/, 'should not act as a setter';
}

1;