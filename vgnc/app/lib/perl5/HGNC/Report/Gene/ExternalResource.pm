package HGNC::Report::Gene::ExternalResource;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has source => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has id => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has url => (
  is       => 'ro',
  isa      => 'Str'
);

has type => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has links => (
  is       => 'ro',
  isa      => 'Maybe[ArrayRef]'
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

__PACKAGE__->meta->make_immutable;
1;