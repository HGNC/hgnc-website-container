package Test::HGNC::DB::Accessor::Homologs::RodentById;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Homologs::RodentById;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Homologs::RodentById' );
}

after 'test_setup' => sub {
  my $test = shift;
  
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['rms_id',     'rms_sym', 'rms_hgnc_id'],
    ['MGI:101758', 'Pet2',    '0']
  ];
  
  $test->mock_class( $test->class_name->new({
    id => 'MGI:101758',
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(new id symbol hgnc_id);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 'MGI:101758', 'retrieved the id correctly';
}

sub test_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->symbol('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->symbol, 'Pet2', 'retrieved the symbol correctly';
}

sub test_hgnc_id {
  my $test = shift;
  throws_ok {$test->mock_class->hgnc_id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->hgnc_id, '0', 'retrieved the symbol correctly';
}

1;