package HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId;

use Modern::Perl '2010';
use Moose;
use HGNC::DB::Accessor::Result::Homolog::Vgnc;
use namespace::autoclean;

has homologs => (
  is => 'ro',
  isa => 'Maybe[ArrayRef[HGNC::DB::Accessor::Result::Homolog::Vgnc]]',
);

has hgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select g.assigned_id, g.assigned_symbol, REPLACE(s.ensembl_species_name, '_', ' ') as species
    from vgnc_public.genefam_orthologs o, vgnc_public.genefam g, vgnc_public.species s
    where o.db_id_a = ?
    and o.genefam_id_b = g.genefam_id
    and g.taxon_id = s.taxon_id
    and g.status_id in ('6','11','12','3')
  };
}

sub BUILD {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->hgnc_id);
  my @homologs;
  my @data = @{$sth->fetchall_arrayref({})};
  foreach my $row (@data){
    push @homologs, HGNC::DB::Accessor::Result::Homolog::Vgnc->new(
      vgnc_id => $row->{assigned_id},
      hgnc_id => $self->hgnc_id,
      symbol  => $row->{assigned_symbol},
      species => $row->{species}
    );
  }
  $self->{homologs} = \@homologs if scalar @homologs;
}

__PACKAGE__->meta->make_immutable;