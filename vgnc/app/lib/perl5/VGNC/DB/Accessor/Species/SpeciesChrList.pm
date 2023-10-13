package VGNC::DB::Accessor::Species::SpeciesChrList;

use Modern::Perl '2010';
use Moose;

has species => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has chrs => (
  is => 'rw',
  isa => 'Maybe[ArrayRef]',
  lazy => 1,
  init_arg => undef,
  builder => '_build_species_chr_list'
);


with 'VGNC::DB::Accessor';

sub _build_species_chr_list {
  my $self = shift;
	my $schema = $self->db_connection->schema; 
  my @chrs;
  
  my @ahc  = $schema->resultset('AssemblyHasChr')->search({
    'assembly.is_current' => 1,
    'chr.coord_system' => 'chromosome',
    'chr.type' => 'Primary Assembly',
    'chr.display_name'   => {-not_like => 'Un%'},
    'species.display_name' => $self->species,
    'species.is_live' => {'-in' => [qw/F T Y/]}
  },{
    prefetch => [
      'assembly',
      { 'chr' => 'species' } 
    ],
    group_by => 'chr.display_name',
    order_by => { -asc => 'chr.display_name' } 
  })->all;   
    
  foreach my $ac (@ahc){
    my $chr_entry = {
      displayName => $ac->chr->display_name,
    };
    push @chrs, $chr_entry;
  }   
  
  return \@chrs;
}

__PACKAGE__->meta->make_immutable;
