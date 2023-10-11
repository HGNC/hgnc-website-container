package HGNC::CaptchaForm::Feedback;

use Modern::Perl '2010';
use Moose;
use HGNC::Mailer;
use Email::Valid;
use namespace::autoclean;

has email => (
  isa => 'Maybe[Str]',
  is => 'ro',
  required => 1,
  trigger => \&_test_email,
);

has newsletter => (
  isa => 'Maybe[Str]',
  is => 'ro',
  default  => 'no'
);

has changes => (
  isa => 'Maybe[Str]',
  is => 'ro',
  default  => 'no'
);

has consent => (
  isa => 'Maybe[Str]',
  is => 'ro',
  default  => 'None'
);

has feedback => (
  isa     => 'Maybe[Str]',
  is      => 'ro',  
  required => 1,
  trigger => \&_test_feedback,
);

has name => (
  isa      => 'Maybe[Str]',
  is       => 'ro',
  default  => ''
);

has is_test => (
  isa      => 'Maybe[Bool]',
  is => 'ro',
  default => 0
);

with 'HGNC::CaptchaForm';

sub _test_email {
  my ($self, $email) = @_;
  if($email){
    unless (Email::Valid->address($email)){
      $self->_add_error('Email', "$email is an invalid email address");
    }
  }
  else {
    $self->_add_error('Email', 'Not provided');
  }
}

sub _test_feedback {
  my ($self, $feedback) = @_;
  $self->_add_error('Feedback', 'Not provided') unless $feedback =~ m/(.*\w.*)/s;
}

sub BUILD {
  my $self = shift;
  unless($self->errors || $self->is_test){
    my $message = sprintf "Submitter: %s\nNewsletter: %s\nSymbol changes notice: %s\nConsent: %s\n\nFeedback:\n%s",
                          $self->name,
                          $self->newsletter,
                          $self->changes,
                          $self->consent,
                          $self->feedback;
    my $subject = sprintf 'HGNC feedback from %s', $self->email;
    warn "sending email";
    HGNC::Mailer->new(
      to      => 'nome@ebi.ac.uk',
      from    => $self->email,
      subject => $subject,
      message => $message
    )->send;
  }
  if ($self->is_test){
    my @errors = grep {! m/^Recaptcha/} @{$self->errors};
    if(scalar @errors){
      $self->{errors} = \@errors;
    }
    else {
      $self->{errors} = undef;
      $self->clear_errors;
    }
  }
}

__PACKAGE__->meta->make_immutable;