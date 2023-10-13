package HGNC::Report::Gene::ExternalResource::LsdbResource;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

extends 'HGNC::Report::Gene::ExternalResource';

has db_name => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has '+id' => (
  required => 0
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

__PACKAGE__->meta->make_immutable;
1;