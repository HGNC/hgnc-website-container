package HGNC::DB::Accessor::Stats::Gene::LocusGroupsByChr;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Stats::Gene::LocusGroups';

has chr => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

override '_build_sql' => sub {
  return q{
    select gd_locus_group as locus_group, 
           gd_locus_type as locus_type,
           count(gd_locus_type) as count_type
    from pub_hgnc
    where gd_status = 'Approved'
    and gd_pub_chrom_map_sort like ?
    group by gd_locus_type, gd_locus_group
    order by gd_locus_group;
  };
};

override '_get_data' => sub {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  my $query = $self->chr . '%';
  $sth->execute($query);
  my $data = $sth->fetchall_arrayref({});
  $sth->finish;
  return $data;
};

__PACKAGE__->meta->make_immutable;