package VGNC::DB::Accessor::Stats::DBLastUpdated;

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

with 'VGNC::DB::Accessor';


sub _build_date {
  my $self = shift;

  my $raw_date = $ENV{VGNC_DATA_SUFFIX} // q{};
  if ($raw_date =~ /^_(\d{4})_(\d{2})_(\d{2})$/) {
    return join q{-}, $1, $2, $3;
  }

  my $date = eval {
    my $sth = $self->db_connection->dbh->prepare(q{
      select max(date) as last_updated
      from gene_history
    });
    $sth->execute;
    my $row = $sth->fetchrow_hashref;
    $sth->finish;
    return $row->{last_updated};
  };

  return $date // q{};
}

__PACKAGE__->meta->make_immutable;
