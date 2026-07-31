package VGNC::DB::Accessor::Result::Homolog::Hgnc;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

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

has speciesLatin => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has source => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

__PACKAGE__->meta->make_immutable;
1;
