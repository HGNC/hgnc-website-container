package Test::HGNC::CaptchaForm;

use Test::Class::Moose::Role;
use HTTP::Response;
use Test::LWP::UserAgent;

with 'Test::Class::Moose::Role::AutoUse';

requires 'test_recaptcha';

sub test_constructor {
  my $self = shift;
  can_ok $self->class_name, qw(errors recaptcha _add_error has_errors);
}

sub test_add_error {
  my $self = shift;
  $self->mocked_class->_add_error('wibble', 'wobble');
  cmp_deeply $self->mocked_class->{errors}, ['wibble. wobble'], 'should add an error to errors array';
}


sub test_errors {
  my $self = shift;
  $self->mocked_class->errors(['wibble. wobble']);
  cmp_deeply $self->mocked_class->errors, ['wibble. wobble'], 'should get errors';
}

sub test_has_errors {
  my $self = shift;
  $self->mocked_class->errors(['wibble. wobble']);
  ok $self->mocked_class->has_errors, 'should say errors found';
}

1;