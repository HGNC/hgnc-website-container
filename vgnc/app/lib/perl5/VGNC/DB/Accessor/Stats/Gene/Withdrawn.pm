package VGNC::DB::Accessor::Stats::Gene::Withdrawn;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has count => (
  isa => 'Maybe[Str]',
  is => 'ro',
  init_arg => undef,
  lazy => 1,
  builder => '_build_count'
);

has species => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has sql => (
  isa      => 'Str',
  is       => 'ro',
  init_arg => undef,
  lazy     => 1,
  builder => '_build_sql'
);

with 'VGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  if ($self->species ne 'All') {
    return q{
      select  count(g.genefam_id) as count_type from genefam g 
      left join gene_status gs on g.status_id = gs.id
      left join species s on g.taxon_id = s.taxon_id
      where gs.display in ("Entry Withdrawn", "Symbol Withdrawn")
      and s.display_name = ?

    };
  } else {
    return q{
      select  count(g.genefam_id) as count_type from genefam g 
      left join gene_status gs on g.status_id = gs.id
      where gs.display in ("Entry Withdrawn", "Symbol Withdrawn")
    };
  }
};

sub _get_data {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  if ($self->species eq 'All'){
    $sth->execute;
  } else {
    $sth->execute($self->species);
  }
  my $data = $sth->fetchrow_hashref;
  $sth->finish;
  return $data;
}

sub _build_count {
  my $self = shift;
  my %ref;
   
  my $withdrawn_count = $self->_get_data->{count_type};
  return $withdrawn_count;
}


__PACKAGE__->meta->make_immutable;

