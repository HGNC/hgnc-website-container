package HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupCount;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has locus_type_counts => (
  isa => 'Maybe[HashRef]',
  is => 'ro',
  init_arg => undef,
  lazy => 1,
  builder => '_build_locus_type_counts'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  return q{
    SELECT pub_hgnc.gd_locus_type as 'locus_type', count(pub_hgnc.gd_locus_type) as 'count'
    FROM gene_has_family, pub_hgnc
    WHERE gene_has_family.family_id = ?
    AND gene_has_family.hgnc_id = pub_hgnc.gd_hgnc_id
    AND pub_hgnc.gd_status = 'Approved'
    GROUP BY pub_hgnc.gd_locus_type
    ORDER BY count DESC;
  };
}

sub _build_locus_type_counts {
  my $self = shift;

  my $sth = $self->db_connection->dbh->prepare($self->sql);
    $sth->execute($self->id);
    my $total = 0;
    my $result = {
      total      => 0,
      locusTypes => []
    };
    while(my $row = $sth->fetchrow_hashref){
      push @{$result->{locusTypes}}, {
        locusType => $row->{locus_type},
        count     => int($row->{count})
      };
      $result->{total} += $row->{count};
    }
    $sth->finish;
    return $result;
}

__PACKAGE__->meta->make_immutable;