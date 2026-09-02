package HGNC::CaptchaForm;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use LWP::UserAgent;
use Carp qw(croak);
use JSON;
use Moose::Role;

has errors => (
  isa       => 'Maybe[ArrayRef]',
  is        => 'rw',
  predicate => 'has_errors',
  clearer => 'clear_errors',
  default   => undef
);

has recaptcha => (
  isa      => 'Maybe[Str]',
  is       => 'ro',
  trigger  => \&_test_recaptcha,
  #default  => '',
  required => 1
);

has _user_agent => (
  isa => 'LWP::UserAgent',
  is => 'ro',
  lazy => 1,
  default  => sub{
    my $ua = LWP::UserAgent->new;
    return $ua;
  },
);

sub _add_error {
  my ($self, $key, $message) = @_;
  my $err = sprintf('%s. %s', $key, $message);
  if($self->has_errors){
    push @{$self->{errors}}, $err;
  }
  else{
    my @errors = ($err);
    $self->errors(\@errors);
  }
}

sub _test_recaptcha {
  my ($self, $recap_response) = @_;
  if($recap_response){
    my $secret_key = $ENV{HGNC_RECAPTCHA_SECRET};
    croak 'HGNC_RECAPTCHA_SECRET environment variable is not set' unless $secret_key;
    my $url = 'https://www.google.com/recaptcha/api/siteverify';
    my $ua = $self->_user_agent;
    my $response = $ua->post($url, [ secret => $secret_key, response => $recap_response ]);
    croak "Error: ", $response->status_line unless $response->is_success;
    my $content = $response->content;
    my $google_recap = JSON->new->utf8->decode($content);
    unless($google_recap->{success}){
      $self->_add_error('Recaptcha', 'Invalid recaptcha response');
    }
  }
  else {
    $self->_add_error('Recaptcha', 'Not provided');
  }
}

no Moose::Role; 

1;