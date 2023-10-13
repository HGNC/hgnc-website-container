package VGNC::Report::Gene::ExternalResources::ReferenceResources;

use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResource;
use VGNC::DB::Accessor::References::RefsByVgncId;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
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
  
  my $xrefs = VGNC::DB::Accessor::References::RefsByVgncId->new('vgnc_id' => $self->db_result->get_column('vgnc_id'));
  if($xrefs->xrefs){ 
    my $values = _split_by_comma($xrefs->xrefs);
    if($values){  
      my @arr = map {VGNC::Report::Gene::ExternalResource->new(id => $_, source => 'HGNC', type => 'PubMed')} @$values;
      $self->{pubmed_ids} = \@arr;
    }
  }
}

__PACKAGE__->meta->make_immutable;
1;