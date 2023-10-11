package Test::HGNC::Exception::IncompleteParameters;

use Test::Class::Moose;
use HGNC::Exception::IncompleteParameters;

with 'Test::Class::Moose::Role::AutoUse';

sub test_constructor {
  my $test = shift;
  throws_ok {HGNC::Exception::IncompleteParameters->throw({
    message => 'Parameters missing:',
  })} qr/Parameters\smissing:/, 'should throw an error';
}