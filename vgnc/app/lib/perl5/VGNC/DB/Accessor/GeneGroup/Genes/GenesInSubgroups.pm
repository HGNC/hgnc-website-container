package VGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups';

with 'VGNC::DB::Accessor';

sub _build_genes {
  my $self = shift;
	my $schema = $self->db_connection->schema; 
  my @ids = $schema->resultset('HierarchyClosure')->search({
    'me.parent_fam_id' => $self->id,
    'me.child_fam_id' => { '!=' => $self->id }
  },{  
  })->all; 
  
  my $id_set = [ map { $_->child_fam_id } @ids ];  
  
	my @geneFamily = $schema->resultset('GeneHasFamily')->search({
		'me.family_id' => { '-in' => $id_set },
    'gene_status.status' => { '-not_in' => [qw/Pending Suspended/]},
	}, {
		prefetch =>  [
      { 'gene' => [
          'gene_status',
          { 'gene_locus_type' => 'locus_type' },
          { 'locations' => { 'location' => 'chr' } },
        ],
       },
      'family'
    ] 
	})->all;
	
  my @genes;

  foreach my $gene_family_row ( @geneFamily) { 
    my $gene = {
      hgncID          => $gene_family_row->gene->assigned_id,
      approvedSymbol  => $gene_family_row->gene->assigned_symbol,
      approvedName    => $gene_family_row->gene->assigned_name,
      chromosome      => '-',
      locusType       => $gene_family_row->gene->gene_locus_type->locus_type->type,
      customSort      => $gene_family_row->custom_sort,
      groupName       => $gene_family_row->family->name,
      groupID         => $gene_family_row->family->id,
      species         => $gene_family_row->gene->gene_species->species->display_name,
      img             => '/img/species/thumbnails/species-' . $gene_family_row->gene->taxon_id . '-thumbnail.png'
    };
    
    my (@prev_syms, @alt_syms);
        
    if ( $gene_family_row->gene->prev_symbols){
		  foreach my $prev ($gene_family_row->gene->prev_symbols){
        my $syn_data = {
          symbol => $prev->alt_symbol->symbol
        };
        if ($gene_family_row->custom_sort && $prev->alt_symbol->symbol){
          $syn_data->{highlight} = \1 if $prev->alt_symbol->symbol eq $gene_family_row->custom_sort;
        }
        push @prev_syms, $syn_data; 
      }
      $gene->{previousSymbols} = \@prev_syms  if scalar @prev_syms;     
    }
    
    if ($gene_family_row->gene->alias_symbols) {
      foreach my $alt ($gene_family_row->gene->alias_symbols){
        my $syn_data = {
          symbol => $alt->alt_symbol->symbol
        };
        if ($gene_family_row->custom_sort && $alt->alt_symbol->symbol){ 
          $syn_data->{highlight} = \1 if $alt->alt_symbol->symbol eq $gene_family_row->custom_sort;
        }
        push @alt_syms, $syn_data; 
      }
      $gene->{synonyms} = \@alt_syms if scalar @alt_syms;
    }
 
    $gene->{chromosome} = $gene_family_row->gene->locations->first->location->chr->display_name if $gene_family_row->gene->locations;
    push @genes, $gene;
	}

  my @sorted_genes;
  foreach my $gene (sort { ncmp($a->{approvedSymbol}, $b->{approvedSymbol}) || ncmp($a->{groupName}, $b->{groupName}) || ncmp($a->{customSort}, $b->{customSort})} @genes) {
    push @sorted_genes, $gene;
  }
  

  if(scalar @sorted_genes){
    return \@sorted_genes;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;