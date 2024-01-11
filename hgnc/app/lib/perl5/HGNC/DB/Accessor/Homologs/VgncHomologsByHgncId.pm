package HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId;

use Modern::Perl '2010';
use Moose;
use HGNC::DB::Accessor::Result::Homolog::Vgnc;
use HGNC::Servable::Config;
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
  my $config = $HGNC::Servable::Config;
  my $vgnc_db = sprintf 'vgnc_public%s', $config->{vgnc}->{db_suffix};
  return qq{
    select g.assigned_id, g.assigned_symbol, REPLACE(s.ensembl_species_name, '_', ' ') as species
    from `${vgnc_db}`.genefam_orthologs o, `${vgnc_db}`.genefam g, `${vgnc_db}`.species s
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