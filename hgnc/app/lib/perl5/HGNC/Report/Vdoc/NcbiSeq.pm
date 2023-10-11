package HGNC::Report::Vdoc::NcbiSeq;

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

has hseq_id => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has hseq_seq => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has ensembl_id => (
  is => 'ro',
  isa => 'Str',
  default => ''
);

has vega_id => (
  is => 'ro',
  isa => 'Str',
  default => ''
);

__PACKAGE__->meta->make_immutable;
1;