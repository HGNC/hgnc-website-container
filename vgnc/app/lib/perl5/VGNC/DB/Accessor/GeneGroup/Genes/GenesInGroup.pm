package VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally qw(ncmp);
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup';

with 'VGNC::DB::Accessor';

sub _build_genes {
  my $self = shift;
  my @objs;
  my $id = $self->id;
  my $schema = $self->db_connection->schema;
  my @family_genes = $schema->resultset('GeneHasFamily')->search({
    'me.family_id' => $id,
    'external_db.db_name'  => {'-in' => [qw/ensembl_gene ncbi_gene/] },
    'gene_status.status' => { '-not_in' => [qw/Pending Suspended/]},
  },{
    prefetch => [
      {'gene' =>[
          'gene_status',
          {'gene_locus_type' => 'locus_type' },
          {'xrefs' => {'xref' => 'external_db'}},
          {'locations' => {'location' => 'chr'}},
        ]
      },
      'family'
    ],
    order_by => [{ '-asc' => 'gene.assigned_symbol' }, 'me.custom_sort']
  })->all;
  
  foreach my $family_gene (@family_genes){
    my $gene = $family_gene->gene;
    my %obj = (
      taxonID         => $gene->taxon_id,
      vgncID         	=> $gene->assigned_id,
      approvedSymbol	=> $gene->assigned_symbol,
      approvedName   	=> $gene->assigned_name,
      status         	=> $gene->gene_status->display,
      locusType     	=> $gene->gene_locus_type->locus_type->type,
      groupName     	=> $family_gene->family->name,
      groupID       	=> $self->id,
      customSort     	=> $family_gene->custom_sort,
      species 				=> $gene->gene_species->species->display_name,
      img 						=> '/img/species/thumbnails/species-' . $gene->taxon_id . '-thumbnail.png'
    );
    
    my @locs = $gene->locations;
    # if (scalar @locs > 0){
    #   $obj{chromosome} = $locs[0]->location->chr->display_name;
    # } else {
    #   $obj{chromosome} = '-';
    # }
    foreach my $loc (@locs){
      if($loc->source eq 'Curated'){
        $obj{chromosome} = $loc->location->chr->display_name;
        last;
      }
    }
    $obj{chromosome} = '-' unless $obj{chromosome};
    my @prevs;
    foreach my $prev ($gene->prev_symbols){
      my $prev_data = {
        symbol => $prev->alt_symbol->symbol
      };
      if ($obj{customSort}){
        $prev_data->{highlight} = \1 if $prev->alt_symbol->symbol eq $obj{customSort};
     }
      push @prevs, $prev_data;
    }	
    $obj{previousSymbols} = \@prevs if scalar @prevs;	
    
    my @syns;
    foreach my $alias ($gene->alias_symbols){
      my $syn_data = {
        symbol => $alias->alt_symbol->symbol
      };
      push @syns, $syn_data;
    }	
    $obj{synonyms} = \@syns if scalar @syns;	
    
    foreach my $gx ($gene->xrefs){
      if ($gx->xref->external_db->db_name eq 'ncbi_gene'){
        $obj{ncbiGeneID} = $gx->xref->xref;
      } elsif ($gx->xref->external_db->db_name eq 'ensembl_gene'){
        $obj{ensemblGeneID} = $gx->xref->xref;
      }          
    }
    
    push @objs, \%obj;
  }	
  
  if(scalar @objs){
    my @genes = sort { ncmp($a->{customSort}, $b->{customSort})} @objs;
    return \@genes;
  }
	return undef;
}

__PACKAGE__->meta->make_immutable;