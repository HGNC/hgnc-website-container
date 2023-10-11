package Test::JSONService;

use Moose;
use Test::Most qw(no_plan);
use LWP::UserAgent;
use JSON qw( decode_json encode_json );
use namespace::autoclean;
use Carp qw(croak);

has _user_agent => (
  isa => 'LWP::UserAgent',
  is => 'ro',
  lazy => 1,
  default  => sub {
    my $ua = LWP::UserAgent->new;
    return $ua;
  },
);

has 'response' => (
  isa => 'HTTP::Response',
  is => 'ro',
  lazy => 1,
  default => sub {
    my $self = shift;
    return $self->_user_agent->get($self->url);
  }
);

has 'url' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has expected_empty => (
  is => 'ro',
  isa => 'Bool',
  default => 0
);

has expected_error => (
  is => 'ro',
  isa => 'Bool',
  default => 0
);

sub tests {
  my $self = shift;
  my $response = $self->response;

  if($self->expected_error && $self->expected_empty){
    croak 'test should not be set to be empty and user error prone in constructor!';
  }
  elsif($self->expected_error){
    if ($response->code == 400) {
      is $response->code, 400, "Returns code 400";
      ok $response->header( 'Content-Type' ) =~ m/text\/html/, 'Should return html content type';
    }
    else {
      ok 0, sprintf q(Incorrect status: expected '%s' but got '%s' ), 400, $response->code;
    }
  }
  elsif($self->expected_empty){
    if ($response->code == 204) {
      ok $response->is_success, "Returns code 204";
      ok $response->header( 'Content-Type' ) =~ m/text\/plain/, 'Should return plain text content type';
    }
    else {
      ok 0, sprintf q(Incorrect status: expected '%s' but got '%s' ), 204, $response->code;
    }
  }
  else {
    if($response->code == 200){
      my $json = JSON->new;
      ok $response->is_success, "Returns code 200";
      ok $response->header( 'Content-Type' ) =~ m/application\/json/, 'Should return JSON content type';
      my $valid_json = 0;
      eval{
        my $content =  $response->content;
        $json->decode( $content );
        $valid_json = 1;
      };
      ok $valid_json, "Service returns valid JSON"
    }
    else{
      ok 0, sprintf q(Incorrect status: expected '%s' but got '%s' ), 200, $response->code;
    }
  }
}

sub run {
  my $self = shift;
  $self->tests;
}

1;