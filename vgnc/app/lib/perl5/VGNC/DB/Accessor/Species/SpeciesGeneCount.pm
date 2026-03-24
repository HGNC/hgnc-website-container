package VGNC::DB::Accessor::Species::SpeciesGeneCount;

use Modern::Perl '2010';
use Moose;

has species_count => (
is => 'rw',
isa => 'Maybe[ArrayRef]',
lazy => 1,
init_arg => undef,
builder => '_build_species_count'
);

with 'VGNC::DB::Accessor';

sub _build_species_list {
  my $self = shift;
	my $schema = $self->db_connection->schema; 
  my @species;
  
  my @spp = $schema->resultset('Species')->search({
    is_live => {'-in' => [qw/F T Y/]}
  },{
    order_by => { -asc => 'display_name' } 
  })->all;   

  foreach my $sp (@spp){
    my $species_entry = {
      displayName => $sp->display_name,
      class => $sp->is_live,
      taxonId => $sp->taxon_id
    };
    push @species, $species_entry;
  }

  return \@species;
}

sub _build_species_count {
  my $self = shift;
	my $schema = $self->db_connection->schema; 
  
  my @spp = $schema->resultset('Gene')->search({
    'gene_status.display' => 'Approved',
    'species.is_live' => {'-in' => [qw/F T Y/]},
  },{
    select =>  ['species.taxon_id', 'species.display_name', 'species.ensembl_species_name', 'species.is_live', { count => 'me.assigned_id'}],
    as => [qw/taxon_id display_name ensembl_name type count/], 
    prefetch => ['gene_status', { 'gene_species' => 'species'}],
    group_by => 'me.taxon_id',
    order_by => [{ -desc => 'count'},{-asc => 'species.display_name'}] 
  })->all; 
    
  my @species;
  foreach my $sp (@spp){
    my $class = $sp->get_column('type') =~/T|Y/ ? "Full gene set" : "Selected gene families only";
    my $img = "/img/species/thumbnails/species-" . $sp->get_column('taxon_id') . "-thumbnail.png";
    my $ensembl_name = ucfirst($sp->get_column('ensembl_name'));
    $ensembl_name =~s/_/ /g;
    my $search_url = '/tools/search/#!/all?query=&rows=10&start=0&filter=document_type:gene&filter=species:"'. $sp->get_column('display_name') . '"'; 


    my $species_entry = {
      displayName => $sp->get_column('display_name'),
      ensemblName => $ensembl_name, 
      class => $class,
      taxonId => $sp->get_column('taxon_id'),
      count => $sp->get_column('count'),
      img => $img,
      searchUrl => $search_url
    };
    push @species, $species_entry;
  }
  
  return \@species;
}

__PACKAGE__->meta->make_immutable;
