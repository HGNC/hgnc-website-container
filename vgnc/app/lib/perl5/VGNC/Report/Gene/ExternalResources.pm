package VGNC::Report::Gene::ExternalResources;

use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResources::GeneResources;
use HGNC::Report::Gene::ExternalResources::NucleotideResources;
use VGNC::Report::Gene::ExternalResources::ProteinResources;
use VGNC::Report::Gene::ExternalResources::HomologResources;
use VGNC::Report::Gene::ExternalResources::ReferenceResources;
use VGNC::Report::Gene::ExternalResources::SpecialistResources;

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  return { %this };
}

has db_result => (
  is  => 'ro',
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

sub BUILD {
  my $self = shift;
	
  $self->{genes} = VGNC::Report::Gene::ExternalResources::GeneResources->new(
    db_result => $self->db_result,
  )->resources;

  $self->{nucleotides} = HGNC::Report::Gene::ExternalResources::NucleotideResources->new(
    db_result => {}
  )->resources;

  $self->{proteins} = VGNC::Report::Gene::ExternalResources::ProteinResources->new(
    db_result => $self->db_result
  )->resources;
	  
  $self->{homologs} = VGNC::Report::Gene::ExternalResources::HomologResources->new(
    db_result => $self->db_result
  )->species;
  
  $self->{specialists} = VGNC::Report::Gene::ExternalResources::SpecialistResources->new(
    db_result => $self->db_result
  )->resources;

  $self->{references} = VGNC::Report::Gene::ExternalResources::ReferenceResources->new(
    db_result => $self->db_result
  )->pubmed_ids;

=cut
  $self->{clinical} = VGNC::Report::Gene::ExternalResources::ClinicalResources->new(
    db_result => $self->db_result
  )->resources;


  $self->{others} = VGNC::Report::Gene::ExternalResources::OtherResources->new(
    db_result => $self->db_result
  )->resources;
=cut
}
__PACKAGE__->meta->make_immutable;
1;