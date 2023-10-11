package Google::Analytics::EventTracking;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on

use Moose;
use Google::Analytics::MeasurementProtocol;
use URI::Escape;

has default_geoid => (
  isa      => 'Int',
  is       => 'ro',
  default  => 1006598
);

has tid => (
  isa      => 'Str',
  is       => 'ro',
  required => 1
);

has proxy => (
  isa => 'Maybe[Str]',
  is => 'ro'
);

has page_name => (
  isa      => 'Str',
  is       => 'ro',
  required => 1
);

has event_category => (
  isa      => 'Str',
  is       => 'ro',
  required => 1
);

has event_action => (
  isa      => 'Str',
  is       => 'ro',
  required => 1
);

has event_label => (
  isa      => 'Str',
  is       => 'ro',
  required => 1
);

has page_url => (
  isa      => 'Str',
  is       => 'ro',
  required => 1
);

has ga_args => (
  isa => 'HashRef',
  is  => 'rw'
);

has measurement_protocol => (
  isa => 'Google::Analytics::MeasurementProtocol',
  is => 'ro'
);

sub report {
  my $self = shift;
  unless($self->measurement_protocol->send( 'event', $self->ga_args )){
    warn sprintf "Could not GA track request: %s\n", $self->page_name;
  }
}

sub BUILD {
  my $self = shift;
  #GA code
  my $cid = '595a7897-9dcc-499b-9cd6-ed21c8a4e770';
  my $remote_addr = 'unknown';

  if($ENV{REMOTE_ADDR}){
    my @ip = split '\.', $ENV{REMOTE_ADDR};
    if($ip[0] != 172 && $ip[1] != 22){
      $remote_addr = $ENV{REMOTE_ADDR};
    }
    for(my $i = 0; $i<4; $i++){
      $ip[$i] = sprintf '%03u', $ip[$i];
    }
    $cid = sprintf '595a7897-9dcc-499b-9cd6-%d%d%d%d', @ip;
  }

  $ENV{HTTP_PROXY} = $self->proxy if $self->proxy;
  $self->{measurement_protocol} = Google::Analytics::MeasurementProtocol->new(
    tid => $self->tid,
    cid => $cid
  );
  my $uip = $remote_addr;
  my $page_url =  $ENV{QUERY_STRING} ? $self->page_url .'?'. $ENV{QUERY_STRING} : $self->page_url;
  my $ga_args = {
    an => lc $self->page_name,
    uip => $uip,
    cd => uri_escape($page_url),
    ec => $self->event_category,
    ea => $self->event_action,
    el => $self->event_label
  };
  $ga_args->{geoid} = $self->default_geoid if $remote_addr eq 'unknown';
  $self->ga_args($ga_args);
  #end of GA code

}

1;