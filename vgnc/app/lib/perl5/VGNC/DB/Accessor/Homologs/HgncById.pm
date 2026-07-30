package VGNC::DB::Accessor::Homologs::HgncById;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has id => (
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
    WHERE gd_hgnc_id = ?
    LIMIT 1
  };
}

sub _normalize_hgnc_id {
  my $hgnc_id = shift;
  return undef unless defined $hgnc_id;

  $hgnc_id =~ s/^\s+|\s+$//g;
  $hgnc_id =~ s/^HGNC://i;

  return undef unless $hgnc_id =~ m/^\d+$/;
  return $hgnc_id;
}

sub BUILD {
  my $self = shift;

  my $normalized_hgnc_id = _normalize_hgnc_id( $self->id );
  return unless $normalized_hgnc_id;

  my $sth = $self->db_connection->dbh->prepare( $self->sql );
  $sth->execute($normalized_hgnc_id);

  my @data = @{ $sth->fetchall_arrayref( {} ) };
  if ( scalar @data ) {
    $self->{hgnc_id} = sprintf 'HGNC:%s', $data[0]->{gd_hgnc_id};
    $self->{symbol}  = $data[0]->{gd_app_sym};
  }
}

__PACKAGE__->meta->make_immutable;
1;
