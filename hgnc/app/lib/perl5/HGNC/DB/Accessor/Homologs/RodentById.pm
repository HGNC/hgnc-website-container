package HGNC::DB::Accessor::Homologs::RodentById;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has symbol => (
  is => 'ro',
  isa => 'Maybe[Str]',
  init_arg => undef
);

has hgnc_id => (
  is => 'ro',
  isa => 'Maybe[Int]',
  init_arg => undef
);

has id => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    SELECT rms_id, rms_sym, rms_hgnc_id
    FROM rat_mus_symbol
    WHERE rms_id = ?
  };
}

sub BUILD {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);

  my @data = @{$sth->fetchall_arrayref({})};
  if(scalar @data){
    $self->{symbol} = $data[0]->{rms_sym};
    $self->{hgnc_id} = $data[0]->{rms_hgnc_id};
  }
}

__PACKAGE__->meta->make_immutable;