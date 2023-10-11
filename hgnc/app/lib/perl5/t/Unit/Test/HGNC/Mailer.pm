package Test::HGNC::Mailer;

use Test::Class::Moose;
use Test::MockModule;
use HGNC::Mailer;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'test_mailer' => ( is => 'rw', isa => 'HGNC::Mailer' );
}

sub test_setup {
  my $test = shift;
  $test->test_mailer( $test->class_name->new({
      from => 'kris@ebi.ac.uk',
      to => 'kris@ebi.ac.uk',
      subject => 'test',
      message => 'wibble'
  }));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(new to from subject message send);
  ok my $mailer = $test->test_mailer, 'We should have a test mailer';
  isa_ok $mailer, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_to {
  my $test = shift;
  is $test->test_mailer->to, 'kris@ebi.ac.uk', 'fetches correct "to"';
}

sub test_from {
  my $test = shift;
  is $test->test_mailer->from, 'kris@ebi.ac.uk', 'fetches correct "from"';
}

sub test_subject {
  my $test = shift;
  is $test->test_mailer->subject, 'test', 'fetches correct "subject"';
}

sub test_message {
  my $test = shift;
  is $test->test_mailer->message, 'wibble', 'fetches correct "message"';
}

sub test_send {
  my $test = shift;

  my $module = Test::MockModule->new('Mail::Send');
  my $buffer;
  $module->mock( open => sub (@){
    open my $fh, ">", \$buffer or die 'OUCH@!!@!@';
    return $fh;
  } );

  is $test->test_mailer->send, 1, 'should send an email';
  is $buffer, "From: kris\@ebi.ac.uk\n\nwibble", '...and the correct email was composed';
}

1;