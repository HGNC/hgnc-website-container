package HGNC::Report::Vdoc::LocationNote;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has hgnc_id => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has symbol => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has type => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has gene_id => (
  is => 'ro',
  isa => 'Str',
  default => '-'
);

has ensembl_id => (
  is => 'ro',
  isa => 'Str',
  default => '-'
);

has vega_id => (
  is => 'ro',
  isa => 'Str',
  default => '-'
);

has ccds_id => (
  is => 'ro',
  isa => 'Str',
  default => '-'
);

has coord => (
  is => 'ro',
  isa => 'Str',
  default => '-'
);

__PACKAGE__->meta->make_immutable;
1;