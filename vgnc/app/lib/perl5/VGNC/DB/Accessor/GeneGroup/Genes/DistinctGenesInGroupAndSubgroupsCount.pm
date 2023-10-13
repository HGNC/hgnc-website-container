package VGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount';

with 'VGNC::DB::Accessor';

sub _build_sql {
  return q{
    select count(DISTINCT g.genefam_id) as count
    from hierarchy_closure hc, genefam g, gene_has_family ghf, family_new f, gene_status gs
    where hc.parent_fam_id = ?
    and hc.child_fam_id = f.id
    and f.id != ?
    and hc.child_fam_id = ghf.family_id
    and ghf.genefam_id = g.genefam_id
    and gs.id = g.status_id
    and gs.display = 'Approved'
  };
}

__PACKAGE__->meta->make_immutable;