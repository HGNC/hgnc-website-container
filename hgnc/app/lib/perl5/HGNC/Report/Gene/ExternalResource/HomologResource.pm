package HGNC::Report::Gene::ExternalResource::HomologResource;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::Report::Gene::ExternalResource';

has symbol => (
  is => 'ro',
  isa => 'Str'
);

has species => (
  is => 'ro',
  isa => 'Str'
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

__PACKAGE__->meta->make_immutable;
1;