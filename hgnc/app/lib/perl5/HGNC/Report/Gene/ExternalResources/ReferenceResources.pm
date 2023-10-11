package HGNC::Report::Gene::ExternalResources::ReferenceResources;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResource;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
  isa => 'HashRef',
  required => 1
);

has pubmed_ids => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

sub _split_by_comma {
  my $to_split = shift;
  if ($to_split){
    return [split(m/,\s+/, $to_split)];
  }
  return undef;
}

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  if(scalar keys %this){
    return { %this };  
  }
  return undef;
}

sub BUILD {
  my $self = shift;
  if($self->db_result->{"curated_pubmed"}){
    my $values = _split_by_comma($self->db_result->{"curated_pubmed"});
    if($values){
      my @arr = map {HGNC::Report::Gene::ExternalResource->new(id => $_, source => 'HGNC', type => 'PubMed')} @$values;
      $self->{pubmed_ids} = \@arr;
    }
  }
}

__PACKAGE__->meta->make_immutable;
1;