package VGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupAndSubgroupsCount;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupAndSubgroupsCount';

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  return q{
    SELECT locus_type, count(locus_type) as count
    FROM (
      select distinct g.genefam_id as 'vgnc_id', lt.type as 'locus_type'
      from hierarchy_closure hc, 
      genefam g, 
      gene_has_family ghf, 
      family_new f,
      gene_has_locus_type ghlt,
      locus_type lt,
      gene_status gs
      where hc.parent_fam_id = ?
      and hc.child_fam_id = f.id
      and f.id != ?
      and hc.child_fam_id = ghf.family_id
      and ghf.genefam_id = g.genefam_id
      and ghlt.genefam_id = g.genefam_id
      and lt.id = ghlt.locus_type_id
      and gs.id = g.status_id
      and gs.display = 'Approved'
    ) genefam
    GROUP BY locus_type
    ORDER BY count DESC
  };
}

__PACKAGE__->meta->make_immutable; 