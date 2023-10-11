package HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupAndSubgroupsCount;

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
    select hgnc.locus_type, count(hgnc.locus_type) as 'count'
    from ( 
      select distinct h.gd_hgnc_id as 'hgnc_id', h.gd_locus_type as 'locus_type'
      from hierarchy_closure hc, pub_hgnc h, gene_has_family ghf, family_new f
      where hc.parent_fam_id = ?
      and hc.child_fam_id = f.id
      and f.id != ?
      and hc.child_fam_id = ghf.family_id
      and ghf.hgnc_id = h.gd_hgnc_id
      and h.gd_status = 'Approved'
    ) hgnc
    GROUP BY hgnc.locus_type
    ORDER BY count DESC;
  };
}

 sub _build_locus_type_counts {
    my $self = shift;
    my $sth = $self->db_connection->dbh->prepare($self->sql);
    $sth->execute($self->id, $self->id);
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