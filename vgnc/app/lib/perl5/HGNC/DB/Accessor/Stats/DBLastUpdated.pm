package HGNC::DB::Accessor::Stats::DBLastUpdated;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has date => (
  isa => 'Str',
  is => 'ro',
  init_arg => undef,
  lazy => 1,
  builder => '_build_date'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select distinct ls_date
    from locus_stats_chr
    order by ls_date DESC;
  };
};

sub _build_date {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my $date = $sth->fetchrow_hashref->{ls_date};
  $sth->finish;
  return $date;
}

__PACKAGE__->meta->make_immutable;