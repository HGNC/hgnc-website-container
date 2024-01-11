package HGNC::REST::Accessor::Solr::Suggest;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
  trigger => \&_query_trigger,
);

has result => (
  isa => 'Maybe[Str]',
  is  => 'ro',
  init_arg => undef
);

with 'HGNC::REST::Accessor::Solr';

has '+start' => (required => 0);

has '+rows' => (required => 0);

sub _query_trigger {
  my ($self, $query) = @_;
  return '' unless $query; 
  $self->{query} = $query;
}

sub _build_url {
  return '/tools/search/#!/';
}

sub _build_solr_url {
  my $self = shift;
  my $search_url = sprintf(
    '%s:%d/solr/hgnc%s/suggest?suggest.q=%s',
    $self->server_config->{solr}->{host},
    $self->server_config->{solr}->{port},
    $self->server_config->{solr}->{db_suffix},
    $self->query
  );
  return $search_url;
}

sub BUILD {
  my $self = shift;
  $self->{result} = $self->solr_result;
}

__PACKAGE__->meta->make_immutable;