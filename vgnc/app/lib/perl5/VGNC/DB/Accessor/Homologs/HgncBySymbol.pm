package VGNC::DB::Accessor::Homologs::HgncBySymbol;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has query_symbol => (
  is       => 'ro',
  isa      => 'Str',
  required => 1,
);

has hgnc_id => (
  is       => 'ro',
  isa      => 'Maybe[Str]',
  init_arg => undef,
);

has symbol => (
  is       => 'ro',
  isa      => 'Maybe[Str]',
  init_arg => undef,
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    SELECT gd_hgnc_id, gd_app_sym
    FROM pub_hgnc
    WHERE gd_app_sym = ?
    LIMIT 1
  };
}

sub BUILD {
  my $self = shift;

  my $sth = $self->db_connection->dbh->prepare( $self->sql );
  $sth->execute( $self->query_symbol );

  my @data = @{ $sth->fetchall_arrayref( {} ) };
  if ( scalar @data ) {
    $self->{hgnc_id} = sprintf 'HGNC:%s', $data[0]->{gd_hgnc_id};
    $self->{symbol}  = $data[0]->{gd_app_sym};
  }
}

__PACKAGE__->meta->make_immutable;
1;
