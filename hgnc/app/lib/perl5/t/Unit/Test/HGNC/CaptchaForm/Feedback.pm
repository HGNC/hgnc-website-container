package Test::HGNC::CaptchaForm::Feedback;
use Test::Class::Moose;
use Test::MockModule;
use HGNC::CaptchaForm::Feedback;
use HTTP::Response;
use Test::LWP::UserAgent;

with qw(
  Test::HGNC::CaptchaForm
  Test::Class::Moose::Role::AutoUse
);

BEGIN {
  has 'mocked_class' => ( is => 'rw', isa => 'HGNC::CaptchaForm::Feedback' );
  has 'send_called'  => ( is => 'rw', isa => 'Bool');
}

sub test_setup {
  my $self = shift;
  my $module = Test::MockModule->new('HGNC::Mailer');
  my $send_called = 0;
  $module->mock( send => sub {
    $send_called = 1
  } );
  my $ua = Test::LWP::UserAgent->new;
  $ua->map_response(
    qr{recaptcha/api/siteverify}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], q({"success": true}))
  );
  $self->mocked_class( $self->class_name->new({
    email => 'kris@ebi.ac.uk',
    feedback => 'Wibble wobble',
    name => 'Mr Wibble',
    recaptcha => 'wibble',
    _user_agent => $ua
  }));
  $self->send_called($send_called);
}

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(new email newsletter feedback name);
  ok my $mailer = $test->mocked_class, 'We should have a Feedback';
  isa_ok $mailer, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
  ok $test->send_called, 'Would send an email';
};

sub test_email {
  my $test = shift;
  is $test->mocked_class->email, 'kris@ebi.ac.uk', 'fetches correct "email"';
}

sub test_feedback {
  my $test = shift;
  is $test->mocked_class->feedback, 'Wibble wobble', 'fetches correct "feedback"';
}

sub test_name {
  my $test = shift;
  is $test->mocked_class->name, 'Mr Wibble', 'fetches correct "name"';
}

sub test_newsletter {
  my $test = shift;
  is $test->mocked_class->newsletter, 'no', 'fetches correct "newsletter"';
}

sub test_recaptcha {
  my $self = shift;
  my $error_bool = defined $self->mocked_class->errors ? 0 : 1;
  ok $error_bool, 'should have no errors if recaptcha handshake correct';

  my $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{recaptcha/api/siteverify}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], q({"success": false}))
  );
  $self->mocked_class( $self->class_name->new({
    email => 'kris@ebi.ac.uk',
    feedback => 'Wibble wobble',
    name => 'Mr Wibble',
    recaptcha => 'wibble',
    _user_agent => $useragent
  }));
  $error_bool = defined $self->mocked_class->errors ? 1 : 0;
  ok $error_bool, 'should create an error if problem with recaptcha';
}

1;