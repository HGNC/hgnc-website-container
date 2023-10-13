package HGNC::REST::Accessor::PfamDomains;

use Modern::Perl '2010';
use Moose;
use LWP::UserAgent;
use JSON qw( decode_json encode_json );
use namespace::autoclean;

has up_acc => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has domains => (
  is => 'ro',
  isa => 'Maybe[Str]',
  builder => '_build_domains',
  lazy => 1
);

has _error => (
  is => 'rw',
  isa => 'Maybe[Str]'
);

has _user_agent => (
  isa => 'LWP::UserAgent',
  is => 'ro',
  lazy => 1,
  default  => sub{
    my $ua = LWP::UserAgent->new;
    $ua->proxy(['http', 'https'], 'http://www-proxy.ebi.ac.uk:3128/');
    return $ua;
  },
);

sub _build_domains {
  my $self = shift;
  my $ua = $self->_user_agent;
  my $response = $ua->get('http://pfam.xfam.org/protein/'.$self->up_acc.'/graphic');
  if ($response->is_success) {
    if($response->header( 'Content-Type' ) ne 'application/json'){
      $self->_error('No JSON found');
      return undef;
    }
    else{
      eval{
        decode_json($response->content);
      };
      if($@){
        $self->_error('No JSON found');
        return undef;
      }
      return $response->content;
    }
  }
  $self->_error($response->status_line);
  return undef;
}

__PACKAGE__->meta->make_immutable;