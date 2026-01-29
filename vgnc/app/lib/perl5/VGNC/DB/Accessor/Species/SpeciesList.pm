package VGNC::DB::Accessor::Species::SpeciesList;

use Modern::Perl '2010';
use Moose;

has species => (
  is => 'rw',
  isa => 'Maybe[ArrayRef]',
  lazy => 1,
  init_arg => undef,
  builder => '_build_species_list'
);


with 'VGNC::DB::Accessor';

sub _build_species_list {
  my $self = shift;
	my $schema = $self->db_connection->schema;
  my @species;

  # Subquery to find species with at least one gene
  my $rs_with_genes = $schema->resultset('Species')->search(
    {
      'is_live' => { '-in' => [qw/F T Y/] },
      'gene_species.genefam_id' => { '-not' => undef }
    },
    {
      join => 'gene_species',
      distinct => 1,
      order_by => { -asc => 'display_name' }
    }
  );

  my @spp = $rs_with_genes->all;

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

__PACKAGE__->meta->make_immutable;
