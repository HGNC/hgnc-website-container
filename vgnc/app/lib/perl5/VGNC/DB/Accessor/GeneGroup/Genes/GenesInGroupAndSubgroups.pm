package VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroupAndSubgroups;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has genes => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]',
  lazy => 1,
  init_arg => undef,
  builder => '_build_genes'
);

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

	my @family_genes = $schema->resultset('GeneHasFamily')->search({
    'me.family_id' => { '-in' => $id_set },
    'external_db.db_name'  => {'-in' => [qw/ensembl_gene ncbi_gene/] },
    'gene_status.status' => { '-not_in' => [qw/Pending Suspended/]}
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
    order_by => [{ '-asc' => 'family.name' }, 'me.custom_sort']
  })->all;
  
  my @objs;
  
  foreach my $gene  (@family_genes){
    my %obj = (
      vgncID         => $gene->gene->assigned_id,
      taxonID        => $gene->gene->taxon_id,
      approvedSymbol => $gene->gene->assigned_symbol,
      approvedName   => $gene->gene->assigned_name,
      status         => $gene->gene->gene_status->display,
      locusType      => $gene->gene->gene_locus_type->locus_type->type,
      groupName      => $gene->family->name,
      groupID        => $gene->family->id,
      customSort     => $gene->custom_sort
    );
    
    $obj{chromosome}    = $gene->gene->locations->first->location->chr->display_name;
      
    foreach my $gx ($gene->gene->xrefs){
      if ($gx->xref->external_db->db_name eq 'ncbi_gene'){
        $obj{ncbiGeneID} = $gx->xref->xref;
      } elsif ($gx->xref->external_db->db_name eq 'ensembl_gene'){
        $obj{ensemblGeneID} = $gx->xref->xref;
      }          
    }
    
    if(scalar $gene->gene->prev_symbols != 0){
      my  @prevs; 
      foreach my $p ($gene->gene->prev_symbols){
        push @prevs, $p->alt_symbol->symbol;
      } 
      $obj{previousSymbols} = \@prevs;
    }
    if(scalar $gene->gene->alias_symbols != 0){
      my  @syns; 
      foreach my $s ($gene->gene->alias_symbols){
        push @syns, $s->alt_symbol->symbol;
      }
      $obj{synonyms} = \@syns;
    }
    
    if($gene->family->abbreviation){
      my @roots;
      push @roots, $gene->family->abbreviation;
      $obj{commonRootSymbol} = \@roots;
    }     
    
    push @objs, \%obj;
  }
  return \@objs;
}

__PACKAGE__->meta->make_immutable;
