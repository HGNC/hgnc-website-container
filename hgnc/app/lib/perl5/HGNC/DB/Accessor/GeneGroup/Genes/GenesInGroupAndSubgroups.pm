package HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroupAndSubgroups;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has genes => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]',
  lazy => 1,
  init_arg => undef,
  builder => '_build_genes'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select distinct h.gd_hgnc_id as 'hgncID',
           h.gd_app_sym as 'approvedSymbol',
           h.gd_app_name as 'approvedName',
           h.gd_status as 'status',
           h.gd_prev_sym as 'previousSymbols',
           h.gd_aliases as 'synonyms',
           h.gd_pub_chrom_map as 'chromosome',
           h.gd_locus_type as 'locusType',
           coalesce(gd_pub_eg_id, md_eg_id) as 'ncbiGeneID',
           coalesce(gd_pub_ensembl_id, md_ensembl_id) as 'ensemblGeneID',
           coalesce(gd_vega_ids, md_vega_id) as 'vegaGeneID',
           f.abbreviation as 'commonRootSymbol',
           f.name as 'groupName',
           ghf.family_id as 'groupID'
    from hierarchy_closure hc, pub_hgnc h, gene_has_family ghf, family_new f
    where hc.parent_fam_id = ?
    and hc.child_fam_id = f.id
    and hc.child_fam_id = ghf.family_id
    and ghf.hgnc_id = h.gd_hgnc_id
    and h.gd_status = 'Approved'
    order by f.name ASC, ghf.custom_sort ASC;
  };
}

sub _build_genes {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my @objs;
  while(my $row = $sth->fetchrow_hashref){
    my %obj = (
      hgncID         => $row->{hgncID},
      approvedSymbol => $row->{approvedSymbol},
      approvedName   => $row->{approvedName},
      status         => $row->{status},
      locusType      => $row->{locusType},
      groupName     => $row->{groupName},
      groupID       => $row->{groupID},
    );
    $obj{chromosome}    = $row->{chromosome}    if $row->{chromosome};
    $obj{ncbiGeneID}    = $row->{ncbiGeneID}    if $row->{ncbiGeneID};
    $obj{ensemblGeneID} = $row->{ensemblGeneID} if $row->{ensemblGeneID};
    $obj{vegaGeneID}    = $row->{vegaGeneID}    if $row->{vegaGeneID};
    if($row->{previousSymbols}){
      my @prevs = split m/,[ ]?/, $row->{previousSymbols};
      $obj{previousSymbols} = \@prevs;
    }
    if($row->{synonyms}){
      my @prevs = split m/,[ ]?/, $row->{synonyms};
      $obj{synonyms} = \@prevs;
    }
    if($row->{commonRootSymbol}){
      my @prevs = split m/,[ ]?/, $row->{commonRootSymbol};
      $obj{commonRootSymbol} = \@prevs;
    }
    push @objs, \%obj;
  }
  $sth->finish;
  return \@objs;
}

__PACKAGE__->meta->make_immutable;