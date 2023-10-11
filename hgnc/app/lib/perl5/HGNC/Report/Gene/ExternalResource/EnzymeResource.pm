package HGNC::Report::Gene::ExternalResource::EnzymeResource;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::Report::Gene::ExternalResource';

has iubmb_url => (
  is => 'ro',
  isa => 'Str'
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

__PACKAGE__->meta->make_immutable;
1;