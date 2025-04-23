package HGNC::DB::Accessor::Gene::ReportById;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::Report::Gene;
use namespace::autoclean;

has id => (
  is       => 'ro',
  isa      => 'Int',
  required => 1,
);

has report => (
  is      => 'ro',
  isa     => 'Maybe[HGNC::Report::Gene]',
  lazy    => 1,
  builder => '_build_report'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select  gd_hgnc_id as hgnc_id,
        gd_app_sym as symbol,
        gd_app_name as name,
        gd_status as status,
        gd_prev_sym as prev_symbols,
        gd_prev_name as prev_names,
        gd_aliases as alias_symbols,
        gd_name_aliases as alias_names,
        gd_pub_chrom_map as chromosome_location,
        gd_locus_group as locus_group,
        gd_locus_type as locus_type,
        gd_date2app_or_res as date_approved,
        gd_date_mod as date_modified,
        gd_date_name_change as date_name_changed,
        gd_lsdb_links as lrg_lsdbs,
        gd_other_ids_list as other_ids,
        `groups`.group_ids as group_ids,
        `groups`.group_names as group_names,
        gd_ambiguous as ambiguous,
        gd_pub_acc_ids as curated_insdc,
        gd_ccds_ids as curated_ccds,
        gd_pubmed_ids as curated_pubmed,
        gd_enz_ids as curated_enzyme_comm,
        gd_pub_refseq_ids as curated_refseq,
        md_refseq_id as derived_refseq,
        gd_pub_eg_id as curated_ncbi_gene,
        md_eg_id as derived_ncbi_gene,
        md_prot_id as derived_uniprot,
        md_mim_id as derived_omim,
        gd_pub_ensembl_id as curated_ensembl_gene,
        md_ensembl_id as derived_ensembl_gene,
        gd_vega_ids as curated_vega_gene,
        md_vega_id as derived_vega_gene,
        md_ucsc_id as derived_ucsc_gene,
        gd_mgd_id as curated_mgd_ids,
        md_mgd_id as derived_mgd_ids,
        md_rgd_id as derived_rgd_ids,
        md_lncipedia as derived_lncipedia_gene,
        md_rna_central_ids as derived_rna_central_id,
        md_gtrnadb as derived_gtrnadb_gene,
        md_agr as derived_agr_hgnc_id,
        curator_notes.comments,
        gd_stable_symbol as stable_symbol,
        mane_select.refseq_nuc_accs as mane_refseq,
        mane_select.ensembl_nuc_accs as mane_ensembl,
        gc.hgnc_id as gencc_hgnc_id,
        md_alphafold as derived_alphafold
from pub_hgnc
left outer join (
    select pub_hgnc.gd_hgnc_id as hgnc_id,
    GROUP_CONCAT(family_new.id SEPARATOR '|') as group_ids,
    GROUP_CONCAT(family_new.name SEPARATOR '|') as group_names
    from pub_hgnc
    join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id
    join family_new on gene_has_family.family_id = family_new.id
    where pub_hgnc.gd_hgnc_id = ?
    GROUP BY pub_hgnc.gd_hgnc_id
) AS `groups` on pub_hgnc.gd_hgnc_id = `groups`.hgnc_id
left outer join (
    select pub_hgnc.gd_hgnc_id as hgnc_id,
    GROUP_CONCAT(mane.refseq_nuc_acc SEPARATOR '|') as refseq_nuc_accs,
    GROUP_CONCAT(mane.ensembl_nuc_acc SEPARATOR '|') as ensembl_nuc_accs
    from pub_hgnc
    join mane on pub_hgnc.gd_hgnc_id = mane.hgnc_id
    where pub_hgnc.gd_hgnc_id = ?
    GROUP BY pub_hgnc.gd_hgnc_id
) AS mane_select on pub_hgnc.gd_hgnc_id = mane_select.hgnc_id
left outer join (
    select distinct pub_hgnc.gd_hgnc_id as hgnc_id
    from pub_hgnc
    join gencc on pub_hgnc.gd_hgnc_id = gencc.hgnc_id
    where pub_hgnc.gd_hgnc_id = ?
) as gc on pub_hgnc.gd_hgnc_id = gc.hgnc_id
left outer join (
    select pub_hgnc.gd_hgnc_id as hgnc_id,
    GROUP_CONCAT(comment.note SEPARATOR '|') as comments
    from pub_hgnc
    join comment on pub_hgnc.gd_hgnc_id = comment.hgnc_id
    where pub_hgnc.gd_hgnc_id = ?
    GROUP BY pub_hgnc.gd_hgnc_id
) AS curator_notes on pub_hgnc.gd_hgnc_id = curator_notes.hgnc_id
where pub_hgnc.gd_hgnc_id = ?
group by gd_hgnc_id, gd_app_sym, gd_app_name, gd_status, gd_prev_sym, gd_prev_name,
         gd_aliases, gd_name_aliases, gd_pub_chrom_map, gd_locus_group, gd_locus_type,
         gd_date2app_or_res, gd_date_mod, gd_date_name_change, gd_lsdb_links,
         gd_other_ids_list, `groups`.group_ids, `groups`.group_names, gd_ambiguous,
         gd_pub_acc_ids, gd_ccds_ids, gd_pubmed_ids, gd_enz_ids, gd_pub_refseq_ids,
         md_refseq_id, gd_pub_eg_id, md_eg_id, md_prot_id, md_mim_id, gd_pub_ensembl_id,
         md_ensembl_id, gd_vega_ids, md_vega_id, md_ucsc_id, gd_mgd_id, md_mgd_id,
         md_rgd_id, md_lncipedia, md_rna_central_ids, md_gtrnadb, md_agr,
         curator_notes.comments, gd_stable_symbol, mane_select.refseq_nuc_accs,
         mane_select.ensembl_nuc_accs, gc.hgnc_id, md_alphafold;
  };
}

sub _build_report {
  my $self = shift;
  my $sth  = $self->db_connection->dbh->prepare( $self->sql );
  $sth->execute( $self->id, $self->id, $self->id, $self->id, $self->id);
  my @data = @{ $sth->fetchall_arrayref( {} ) };
  if ( scalar @data ) {
    return HGNC::Report::Gene->new( db_result => $data[0] );
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;
