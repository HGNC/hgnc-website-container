package HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally qw(ncmp);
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
    select  h.gd_hgnc_id as 'hgncID',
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
            ghf.family_id as 'groupID',
            ghf.custom_sort as 'customSort'
    from pub_hgnc h, gene_has_family ghf, family_new f
    where f.id = ?
    and ghf.family_id  = f.id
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
      customSort     => $row->{customSort}
    );
    if($obj{customSort} eq $obj{approvedSymbol}){
      $obj{highlight} = \1;
    }
    $obj{chromosome}    = $row->{chromosome}    if $row->{chromosome};
    $obj{ncbiGeneID}    = $row->{ncbiGeneID}    if $row->{ncbiGeneID};
    $obj{ensemblGeneID} = $row->{ensemblGeneID} if $row->{ensemblGeneID};
    $obj{vegaGeneID}    = $row->{vegaGeneID}    if $row->{vegaGeneID};
    if($row->{previousSymbols}){
      my @symbols = split m/,[ ]?/, $row->{previousSymbols};
      my @prevs;
      foreach my $prev (@symbols){
        my $prev_data = {
          symbol => $prev
        };
        $prev_data->{highlight} = \1 if $prev eq $obj{customSort};
        push @prevs, $prev_data;
      }
      $obj{previousSymbols} = \@prevs if scalar @prevs;

    }
    if($row->{synonyms}){
      my @symbols = split m/,[ ]?/, $row->{synonyms};
      my @syns;
      foreach my $syn (@symbols){
        my $syn_data = {
          symbol => $syn
        };
        $syn_data->{highlight} = \1 if $syn eq $obj{customSort};
        push @syns, $syn_data;
      }
      $obj{synonyms} = \@syns if scalar @syns;
    }
    if($row->{commonRootSymbol}){
      my @symbols = split m/,[ ]?/, $row->{commonRootSymbol};
      $obj{commonRootSymbol} = \@symbols;
    }
    push @objs, \%obj;
  }
  $sth->finish;


  if(scalar @objs){
    my @genes = sort { ncmp($a->{customSort}, $b->{customSort})} @objs;
    return \@genes;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;