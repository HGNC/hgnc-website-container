package HGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has genes => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
  lazy => 1,
  builder => '_build_genes'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  return q{
    select distinct h.gd_hgnc_id, h.gd_app_sym, h.gd_app_name, h.gd_prev_sym,
           h.gd_aliases, h.gd_pub_chrom_map, h.gd_locus_type, ghf.custom_sort, f.`name`, f.id
    from hierarchy_closure hc, pub_hgnc h, gene_has_family ghf, family_new f
    where hc.parent_fam_id = ?
    and hc.child_fam_id = f.id
    and f.id != ?
    and hc.child_fam_id = ghf.family_id
    and ghf.hgnc_id = h.gd_hgnc_id
    and h.gd_status = 'Approved'
    order by f.`name` ASC, ghf.custom_sort ASC;
  };
}

sub _build_genes {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id, $self->id);
  my @genes;
  while (my $row = $sth->fetchrow_hashref){
    my $gene = {
      hgncID         => $row->{gd_hgnc_id},
      approvedSymbol => $row->{gd_app_sym},
      approvedName   => $row->{gd_app_name},
      chromosome     => $row->{gd_pub_chrom_map},
      locusType      => $row->{gd_locus_type},
      customSort     => $row->{custom_sort},
      groupName     => $row->{name},
      groupID       => $row->{id}
    };
    my @synonyms = split m/,\s?/, $row->{gd_aliases} if $row->{gd_aliases};
    my @prevsyms = split m/,\s?/, $row->{gd_prev_sym} if $row->{gd_prev_sym};
    if($row->{custom_sort} eq $row->{gd_app_sym}){
      $gene->{highlight} = \1;
    }

    my @syns;
    foreach my $syn (@synonyms){
      my $syn_data = {
        symbol => $syn
      };
      $syn_data->{highlight} = \1 if $syn eq $row->{custom_sort};
      push @syns, $syn_data;
    }
    $gene->{synonymSymbols} = \@syns if scalar @syns;

    my @prevs;
    foreach my $prev (@prevsyms){
      my $prev_data = {
        symbol => $prev
      };
      $prev_data->{highlight} = \1 if $prev eq $row->{custom_sort};
      push @prevs, $prev_data;
    }
    $gene->{previousSymbols} = \@prevs if scalar @prevs;
    
    
    push @genes, $gene;
  }
  $sth->finish;

  my @sorted_genes;
  foreach my $gene (sort { ncmp($a->{groupName}, $b->{groupName}) || ncmp($a->{customSort}, $b->{customSort})} @genes) {
    push @sorted_genes, $gene;
  }

  if(scalar @sorted_genes){
    return \@sorted_genes;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;