package Test::HGNC::DB::Accessor::HCOP::Symbols;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::HCOP::Symbols;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::HCOP::Symbols' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [['symbol'],['BRAF']];
  $test->mock_class( $test->class_name->new({
    suffix => 'a',
    query => 'BRAF',
    taxon_id => 9606,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(suffix query taxon_id symbols error);
};

sub test_query {
  my $test = shift;
  throws_ok {$test->mock_class->query('ARAF')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->query, 'BRAF', 'retrieved the query correctly';
}

sub test_suffix {
  my $test = shift;
  throws_ok {$test->mock_class->suffix('b')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->suffix, 'a', 'retrieved the suffix correctly';
}

sub test_taxon_id {
  my $test = shift;
  throws_ok {$test->mock_class->taxon_id(9597)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->taxon_id, 9606, 'retrieved the suffix correctly';
}

sub test_error {
  my $test = shift;
  
  my $errored_obj = $test->class_name->new({
    suffix => 'a',
    query => 'BRAF',
    taxon_id => 9606,
    db_connection => $test->mock_class->db_connection
  });

  my $error = $errored_obj->error;
  isa_ok $error, 'HGNC::Report::Warning', 'the error returned';
  is $errored_obj->error->warn, 'NOT FOUND', 'retrieved an error';
  is $errored_obj->error->message, 'Cannot find BRAF for 9606', 'retrieved an error message';
}

sub test_symbols {
  my $test = shift;
  isa_ok $test->mock_class->symbols, 'ARRAY', 'the reference returned';
  cmp_deeply $test->mock_class->symbols, ['BRAF'], 'returns the correct symbols';
  throws_ok {$test->mock_class->symbols(['ARAF'])} qr/read-only\saccessor/, 'should not act as a setter';
}

1;