package VGNC::DB::Accessor::Stats::Gene::LocusGroups;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Stats::Gene::LocusGroups';

has species => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

with 'VGNC::DB::Accessor';

override '_build_sql' => sub {
  my $self = shift;
  if ($self->species ne 'All') {
    return q{
      select lg.name as locus_group, lt.type as locus_type, count(g.genefam_id) as count_type from genefam g 
      left join gene_has_locus_type ghlt on g.genefam_id = ghlt.genefam_id
      left join locus_type lt on ghlt.locus_type_id = lt.id 
      left join locus_group lg on lt.locus_group_id = lg.id
      left join gene_status gs on g.status_id = gs.id
      left join species s on g.taxon_id = s.taxon_id
      where gs.display = "Approved"
      and s.display_name = ?
      group by lg.name, lt.type
      order by locus_group
    };
  } else {
    return q{
      select lg.name as locus_group, lt.type as locus_type, count(g.genefam_id) as count_type from genefam g 
      left join gene_has_locus_type ghlt on g.genefam_id = ghlt.genefam_id
      left join locus_type lt on ghlt.locus_type_id = lt.id 
      left join locus_group lg on lt.locus_group_id = lg.id
      left join gene_status gs on g.status_id = gs.id
      where gs.display = "Approved"
      group by lg.name, lt.type
      order by locus_group
    };
  }
};

override  '_get_data' => sub {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  if ($self->species eq 'All'){
    $sth->execute;
  } else {
    $sth->execute($self->species);
  }
  my $data = $sth->fetchall_arrayref({});
  $sth->finish;
  return $data;
};


__PACKAGE__->meta->make_immutable;
