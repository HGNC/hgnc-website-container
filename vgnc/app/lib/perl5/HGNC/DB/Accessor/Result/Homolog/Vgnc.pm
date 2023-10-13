package HGNC::DB::Accessor::Result::Homolog::Vgnc;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has vgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has symbol => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has species => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has hgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

__PACKAGE__->meta->make_immutable;
1;