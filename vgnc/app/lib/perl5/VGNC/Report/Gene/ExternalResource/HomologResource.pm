package VGNC::Report::Gene::ExternalResource::HomologResource;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::Report::Gene::ExternalResource::HomologResource';


has speciesLatin => (
  is => 'ro',
  isa => 'Str'
);

__PACKAGE__->meta->make_immutable;
1;