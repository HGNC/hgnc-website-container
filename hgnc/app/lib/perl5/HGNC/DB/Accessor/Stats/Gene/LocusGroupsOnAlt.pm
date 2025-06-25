package HGNC::DB::Accessor::Stats::Gene::LocusGroupsOnAlt;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Stats::Gene::LocusGroups';

override '_build_sql' => sub {
  return q{
    select gd_locus_group as locus_group, 
           gd_locus_type as locus_type,
           count(gd_locus_type) as count_type
    from pub_hgnc
    where gd_status = 'Approved'
    and (gd_pub_chrom_map like '%patch%' or gd_pub_chrom_map like '%alternate reference locus%')
    group by gd_locus_type, gd_locus_group
    order by gd_locus_group;
  };
};

__PACKAGE__->meta->make_immutable;