package Test::HGNC::DB::Accessor::Result::Homolog::Vgnc;

use Test::Class::Moose;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Result::Homolog::Vgnc' );
}

sub test_setup {
  my $test = shift;
  $test->mock_class( $test->class_name->new({
    vgnc_id => 'VGNC:1',
    symbol => 'TEST',
    hgnc_id => 'HGNC:1',
    species => 'Chimp'
  }));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  vgnc_id  symbol  hgnc_id
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_vgnc_id {
  my $test = shift;
  throws_ok {$test->mock_class->vgnc_id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->vgnc_id, 'VGNC:1', 'retrieved the vgnc_id correctly';
}

sub test_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->symbol('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->symbol, 'TEST', 'retrieved the symbol correctly';
}

sub test_species {
  my $test = shift;
  throws_ok {$test->mock_class->species('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->species, 'Chimp', 'retrieved the species correctly';
}

sub test_hgnc_id {
  my $test = shift;
  throws_ok {$test->mock_class->hgnc_id ('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->hgnc_id , 'HGNC:1', 'retrieved the hgnc_id correctly';
}

1;