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

# The action passed to grecaptcha.enterprise.execute() on the submitting
# page; the assessment is rejected when it does not match the action
# recorded in the token.
has expected_action => (
  isa     => 'Str',
  is      => 'ro',
  default => 'feedback'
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
    my $project_id = $ENV{HGNC_RECAPTCHA_PROJECT_ID};
    my $api_key    = $ENV{HGNC_RECAPTCHA_API_KEY};
    my $site_key   = $ENV{HGNC_RECAPTCHA_SITE_KEY};
    croak 'HGNC_RECAPTCHA_PROJECT_ID environment variable is not set' unless $project_id;
    croak 'HGNC_RECAPTCHA_API_KEY environment variable is not set' unless $api_key;
    croak 'HGNC_RECAPTCHA_SITE_KEY environment variable is not set' unless $site_key;
    my $url = sprintf('https://recaptchaenterprise.googleapis.com/v1/projects/%s/assessments?key=%s',
                      $project_id, $api_key);
    my $json = JSON->new->utf8->encode({
      event => {
        token          => $recap_response,
        siteKey        => $site_key,
        expectedAction => $self->expected_action
      }
    });
    my $ua = $self->_user_agent;
    my $response = $ua->post($url, 'Content-Type' => 'application/json', Content => $json);
    croak "Error: ", $response->status_line unless $response->is_success;
    my $content = $response->content;
    my $assessment = JSON->new->utf8->decode($content);
    my $token_properties = $assessment->{tokenProperties} || {};
    unless($token_properties->{valid} && ($token_properties->{action} || '') eq $self->expected_action){
      $self->_add_error('Recaptcha', 'Invalid recaptcha response');
    }
  }
  else {
    $self->_add_error('Recaptcha', 'Not provided');
  }
}

no Moose::Role;

1;
