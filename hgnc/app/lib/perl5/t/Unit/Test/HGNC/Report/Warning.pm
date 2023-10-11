package Test::HGNC::Report::Warning;

use Test::Class::Moose;
use HGNC::Report::Warning;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Warning' );
}

sub test_setup {
  my $self = shift;
  $self->mock_class( HGNC::Report::Warning->new(
    warn => 'Wibble',
    message => 'This is a test'
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(new warn message TO_JSON);
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_warn {
  my $test = shift;
  throws_ok {$test->mock_class->warn('TEST')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->warn, 'Wibble', 'retrieved the warning correctly';
}

sub test_message {
  my $test = shift;
  throws_ok {$test->mock_class->message('TESTING')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->message, 'This is a test', 'retrieved the message correctly';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    warn => 'Wibble',
    message => 'This is a test'
  }, 'retrieved the hash correctly for JSON';
}

1;