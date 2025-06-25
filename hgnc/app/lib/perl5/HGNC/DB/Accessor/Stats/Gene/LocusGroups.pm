package HGNC::DB::Accessor::Stats::Gene::LocusGroups;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has counts => (
  isa => 'Maybe[HashRef]',
  is => 'ro',
  init_arg => undef,
  lazy => 1,
  builder => '_build_counts'
);

has _group_order => (
  is => 'ro',
  isa => 'ArrayRef',
  init_arg => undef,
  default  => sub{[
    'protein-coding gene',
    'non-coding RNA',
    'phenotype',
    'pseudogene',
    'other'
  ]}
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select gd_locus_group as locus_group, 
           gd_locus_type as locus_type,
           count(gd_locus_type) as count_type
    from pub_hgnc
    where gd_status = 'Approved'
    group by gd_locus_type, gd_locus_group
    order by gd_locus_group;
  };
};

sub _get_data {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my $data = $sth->fetchall_arrayref({});
  $sth->finish;
  return $data;
}

sub _build_counts {
  my $self = shift;
  my %ref;
  foreach my $row (@{$self->_get_data}){
    $ref{$row->{locus_group}}->{count} += $row->{count_type};
    
    if($row->{locus_type} eq 'pseudogene' || $row->{locus_type} eq 'RNA, pseudogene'){
      $ref{$row->{locus_group}}->{types}->{pseudogene} += $row->{count_type};
    }
    else{
      $ref{$row->{locus_group}}->{types}->{$row->{locus_type}} = $row->{count_type};
    }
  }
  my %for_json= (
    total => 0,
    groups => []
  );
  foreach my $group (@{$self->_group_order}){
    my @types;
    foreach my $type (sort keys %{$ref{$group}->{types}}){
      push @types, {
        type => $type,
        count => int($ref{$group}->{types}->{$type})
      }
    }
    if($ref{$group}->{count}){
      push @{$for_json{groups}}, {
        count => $ref{$group}->{count},
        group => $group,
        types => \@types
      };
      $for_json{total} += $ref{$group}->{count};  
    }
  }
  return \%for_json;
}


__PACKAGE__->meta->make_immutable;