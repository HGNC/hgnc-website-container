package HGNC::REST::Accessor::Solr::Search;

use Modern::Perl '2010';
use Moose;
use HGNC::Solr::Doc::Search;
use namespace::autoclean;

has facets => (
  isa => 'Maybe[HashRef]',
  is => 'rw',
  trigger => \&_facet_set,
);

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
  trigger => \&_query_trigger,
);

with 'HGNC::REST::Accessor::Solr';

sub _query_trigger {
  my ($self, $query) = @_;
  return '' unless $query; 
  $self->{query} = $query;
}

sub _build_url {
  return '/tools/search/#!/';
}

sub _facet_set {
  my ( $self, $facets ) = @_;
  my %cats = @{$facets->{document_type}};
  my %groups = @{$facets->{locus_group}};
  my %types = @{$facets->{locus_type}};
  my %stats = @{$facets->{status}};
  my %tags = @{$facets->{symbol_report_tag}};

  my (@new_statuses, @new_cats, @new_groups, @new_tags);
  
  my $status_template = [
    {
      name => 'Approved',
      count => 0
    },
    {
      name => 'Entry Withdrawn',
      count => 0
    }
  ];
  foreach my $status (@{$status_template}){
    if (exists $stats{lc $status->{name}}){
      $status->{count} = $stats{lc $status->{name}};
      push @new_statuses, $status;
    }
  }
  $facets->{status_set} = \@new_statuses;

  my $category_template = [
    {
      name  => 'Gene',
      count => 0
    },
    {
      name  => 'Group',
      count => 0
    },
    {
      name  => 'Site',
      count => 0
    },
  ];
  foreach my $doc_type (@{$category_template}){
    if (exists $cats{lc $doc_type->{name}}){
      $doc_type->{count} = $cats{lc $doc_type->{name}};
      push @new_cats, $doc_type;
    }
  }
  $facets->{category_set} = \@new_cats;
  
  my $locus_template = [
    {
      name  => 'Protein-coding gene',
      count => 0,
      types => undef
    },
    {
      name  => 'Non-coding RNA',
      count => 0,
      types => [
        {
          name  => 'RNA, cluster',
          count => 0
        },
        {
          name => 'RNA, long non-coding',
          count => 0
        },
        {
          name => 'RNA, micro',
          count => 0
        },
        {
          name => 'RNA, misc',
          count => 0
        },
        {
          name  => 'RNA, ribosomal',
          count => 0
        },
        {
          name => 'RNA, small cytoplasmic',
          count => 0
        },
        {
          name  => 'RNA, small nuclear',
          count => 0
        },
        {
          name  => 'RNA, small nucleolar',
          count => 0
        },
        {
          name  => 'RNA, transfer',
          count => 0
        },
        {
          name  => 'RNA, vault',
          count => 0
        },
        {
          name  => 'RNA, Y',
          count => 0
        }
      ]
    },
    {
      name =>'Phenotype',
      count => 0,
      types => undef
    },
    {
      name => 'Pseudogene',
      count => 0,
      types => [
        {
          name  => 'Immunoglobulin pseudogene',
          count => 0
        },
        {
          name  => 'Pseudogene',
          count => 0
        },
        {
          name  => 'RNA, pseudogene',
          count => 0
        },
        {
          name  => 'T cell receptor pseudogene',
          count => 0
        }
      ]
    },
    {
      name  => 'Other',
      count => 0,
      types => [
        {
          name  => 'Complex locus constituent',
          count => 0
        },
        {
          name => 'Endogenous retrovirus',
          count => 0
        },
        {
          name => 'Fragile site',
          count => 0
        },
        {
          name => 'Immunoglobulin gene',
          count => 0
        },
        {
          name  => 'Protocadherin',
          count => 0
        },
        {
          name => 'Readthrough',
          count => 0
        },
        {
          name  => 'Region',
          count => 0
        },
        {
          name  => 'T cell receptor gene',
          count => 0
        },
        {
          name  => 'Transposable element',
          count => 0
        },
        {
          name  => 'Unknown',
          count => 0
        },
        {
          name  => 'Virus integration site',
          count => 0
        }
      ]
    },
    {
      name  => 'Withdrawn',
      count => 0,
      types => undef
    }
  ];
  foreach my $group (@{$locus_template}){
    if (exists $groups{lc $group->{name}}){
      $group->{count} = $groups{lc $group->{name}};
      my @new_types;
      foreach my $type (@{$group->{types}}){
        if($type && exists $types{lc $type->{name}}){
          my $new_type = {
            name  => $type->{name},
            count => $types{lc $type->{name}}
          };
          push @new_types, $new_type;
        }
      }
      if(scalar @new_types > 0){
        $group->{types} = \@new_types;  
      }
      else {
        $group->{types} = undef;
      }
      push @new_groups, $group;
    }
  }
  $facets->{locus_set} = \@new_groups;

  my $tag_template = [
    {
      name => 'Ambiguous',
      count => 0
    },
    {
      name => 'Placeholder symbol',
      count => 0
    },
    {
      name => 'Stable symbol',
      count => 0
    }
  ];
  foreach my $tag (@{$tag_template}){
    if (exists $tags{$tag->{name}}){
      $tag->{count} = $tags{$tag->{name}};
      push @new_tags, $tag;
    }
  }
  $facets->{tag_set} = \@new_tags;

  $self->{facets} = $facets;
}

sub _build_solr_url {
  my $self = shift;
  my $search_url = sprintf(
    '%s:%d/solr/hgnc%s/browse?q=%s&start=%d&rows=%d&wt=json',
    $self->server_config->{solr}->{host},
    $self->server_config->{solr}->{port},
    $self->server_config->{solr}->{db_suffix},
    $self->query,
    $self->start,
    $self->rows
  );
  if($self->filters){
    foreach my $filter (@{$self->filters}){
      $search_url = "$search_url&fq=$filter";
    }
  }
  
  return $search_url;
}

sub BUILD {
  my $self = shift;
  $self->facets($self->solr_result->{facet_counts}->{facet_fields});
  my @docs;
  foreach my $doc (@{$self->solr_result->{response}->{docs}}){    
    push @docs, HGNC::Solr::Doc::Search->new($doc, $self->solr_result->{highlighting} );
  }
  
  $self->documents(\@docs);
}

__PACKAGE__->meta->make_immutable;