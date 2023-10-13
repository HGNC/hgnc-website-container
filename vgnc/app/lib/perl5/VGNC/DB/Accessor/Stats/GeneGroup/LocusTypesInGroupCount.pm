package VGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupCount;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Stats::GeneGroup::LocusTypesInGroupCount';

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  return q{
    SELECT lt.type as 'locus_type', count(lt.type) as count
    FROM gene_has_family ghf
    LEFT JOIN genefam g on ghf.genefam_id = g.genefam_id
    LEFT JOIN gene_status gs on g.status_id = gs.id
    LEFT JOIN gene_has_locus_type ghlt on ghlt.genefam_id = g.genefam_id
    LEFT JOIN locus_type lt on ghlt.locus_type_id = lt.id
    WHERE ghf.family_id = ?
    AND gs.display = "Approved"
    GROUP BY lt.type
    ORDER BY count DESC
  };
}

__PACKAGE__->meta->make_immutable; 