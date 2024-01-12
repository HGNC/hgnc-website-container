package VGNC::REST::Accessor::Solr::SearchGroup;

use Modern::Perl '2010';
use Moose;
use VGNC::Solr::Doc::QuickGroupSearch;
use namespace::autoclean;

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
  trigger => \&_query_trigger,
);

has facets => (
  isa => 'Maybe[HashRef]',
  is => 'rw',
  trigger => \&_facet_set,
);

has filters => (
  isa => 'Maybe[ArrayRef]',
  is => 'ro',
  required => 1,
);


with 'VGNC::REST::Accessor::Solr';


sub _query_trigger {
  my ($self, $query) = @_;
  return '' unless $query;
  foreach my $key (qw(group_name group_alias gene_alias_name gene_name gene_prev_name)){
    $query = _expand_text_query($query, $key);
  }
  
  if($query !~ m/[":]/){
    $query = _expand_keyword_query($query);
  }
  $self->{query} = $query;
}

sub _build_url {
  return '/tools/search/#!/groups';
}

sub _build_solr_url { 
  my $self = shift;
  my $search_url = sprintf(
    '%s:%d/solr/%sgroups%s/quick_search?q=%s&defType=edismax&tie=0.2&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&facet=true&facet.field=species&start=%d&rows=%d&hl.fragsize=80&sort=score+desc,group_name_sort+asc',
    $self->server_config->{solr}->{host},
    $self->server_config->{solr}->{port},
    $self->server_config->{solr}->{db_prefix},
    $self->server_config->{solr}->{db_suffix},
    $self->query,
    $self->start,
    $self->rows
  );
  if($self->filters){
    foreach my $filter (@{$self->filters}){
      $search_url .= sprintf "&fq=%s:%s", $filter->{key}, $filter->{value};
      $filter->{value} =~ s/%22//g;
    }
  }
  return $search_url;
}

sub _facet_set { 
  my ( $self, $facets ) = @_;
  my %species = @{$facets->{species}};
  
  my (@new_facets, @new_species);
	
  my $species_template = [];
	
  foreach my $sp (sort (keys %species)) {
    $sp = "Vervet-AGM" if $sp =~/ervet/;
    push @{$species_template}, { name => ucfirst($sp), count => 0 }; 
  }
  
  foreach my $doc_type (@{$species_template}){ 
    if (exists $species{lc $doc_type->{name}}){
				
      $doc_type->{count} = $species{lc $doc_type->{name}};
			if ($doc_type->{count} > 0) {
 				push @new_species,  $doc_type;
			}		
    }
  }
	
	$facets->{displaySpecies} = \@new_species;
  $self->{facets} = $facets;
}

sub BUILD {
  my $self = shift;
  $self->facets($self->solr_result->{facet_counts}->{facet_fields});
 
  my @docs; 
  foreach my $doc (@{$self->solr_result->{response}->{docs}}){
    push @docs, VGNC::Solr::Doc::QuickGroupSearch->new($doc, $self->solr_result->{highlighting});
  }

  $self->documents(\@docs);
}


