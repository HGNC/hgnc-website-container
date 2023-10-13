package VGNC::DB::Accessor::Result::Homolog::Vgnc;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Result::Homolog::Vgnc';

has speciesLatin => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

__PACKAGE__->meta->make_immutable;
1;