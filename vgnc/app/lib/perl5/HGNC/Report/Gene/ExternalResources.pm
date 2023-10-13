package HGNC::Report::Gene::ExternalResources;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResources::GeneResources;
use HGNC::Report::Gene::ExternalResources::NucleotideResources;
use HGNC::Report::Gene::ExternalResources::ProteinResources;
use HGNC::Report::Gene::ExternalResources::HomologResources;
use HGNC::Report::Gene::ExternalResources::ClinicalResources;
use HGNC::Report::Gene::ExternalResources::SpecialistResources;
use HGNC::Report::Gene::ExternalResources::OtherResources;
use HGNC::Report::Gene::ExternalResources::ReferenceResources;

use namespace::autoclean;

has db_result => (
  is  => 'ro',
  isa => 'HashRef',
  required => 1
);

has genes => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has nucleotides => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has proteins => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has homologs => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has references => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has clinical => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has specialists => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

has others => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  return { %this };
}

sub BUILD {
  my $self = shift;

  $self->{genes} = HGNC::Report::Gene::ExternalResources::GeneResources->new(
    db_result => $self->db_result
  )->resources;

  $self->{nucleotides} = HGNC::Report::Gene::ExternalResources::NucleotideResources->new(
    db_result => $self->db_result
  )->resources;

  $self->{proteins} = HGNC::Report::Gene::ExternalResources::ProteinResources->new(
    db_result => $self->db_result
  )->resources;
  
  $self->{homologs} = HGNC::Report::Gene::ExternalResources::HomologResources->new(
    db_result => $self->db_result
  )->species;

  $self->{clinical} = HGNC::Report::Gene::ExternalResources::ClinicalResources->new(
    db_result => $self->db_result
  )->resources;

  $self->{references} = HGNC::Report::Gene::ExternalResources::ReferenceResources->new(
    db_result => $self->db_result
  )->pubmed_ids;

  $self->{specialists} = HGNC::Report::Gene::ExternalResources::SpecialistResources->new(
    db_result => $self->db_result
  )->resources;

  $self->{others} = HGNC::Report::Gene::ExternalResources::OtherResources->new(
    db_result => $self->db_result
  )->resources;
}

__PACKAGE__->meta->make_immutable;
1;