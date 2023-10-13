package HGNC::Report::Warning;

use Modern::Perl '2010';
use Moose;

use namespace::autoclean;

has warn => (
  is  => 'ro',
  isa => 'Str',
  required => 1
);

has message => (
  is  => 'ro',
  isa => 'Str',
  required => 1
);

sub TO_JSON {
  my %this = %{ shift() };  
  return { %this };
}


__PACKAGE__->meta->make_immutable;
1;