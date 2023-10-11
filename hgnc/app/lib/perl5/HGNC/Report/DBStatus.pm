package HGNC::Report::DBStatus;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
  isa => 'HashRef',
  required => 1
);

has ok => (
  is  => 'ro',
  isa => 'Bool',
  default => 0
);

sub BUILD {
  my $self = shift;

  if ($self->db_result) {
      $self->{ok} = 1;
  }

}

__PACKAGE__->meta->make_immutable;
1;