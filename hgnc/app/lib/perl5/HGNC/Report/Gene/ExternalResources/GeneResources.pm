package HGNC::Report::Gene::ExternalResources::GeneResources;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResource;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
  isa => 'HashRef',
  required => 1
);

has resources => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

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

  my @resources;
  
  if(my $value = $self->db_result->{"curated_ensembl_gene"} ){
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=$value", source => 'HGNC', type => 'Ensembl', links => [
      {
        type => 'Ensembl region in detail',
        url  => sprintf('https://www.ensembl.org/Homo_sapiens/Location/View?db=core;g=%s', $value),
      },
      {
        type => 'Ensembl gene sequence',
        url  => sprintf('https://www.ensembl.org/Homo_sapiens/Gene/Sequence?g=%s', $value),
      }
    ])];
  }
  elsif($value = $self->db_result->{"derived_ensembl_gene"} ){
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url=> "https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=$value", source => 'Ensembl', type => 'Ensembl', links => [
      {
        type => 'Ensembl region in detail',
        url  => sprintf('https://www.ensembl.org/Homo_sapiens/Location/View?db=core;g=%s', $value),
      },
      {
        type => 'Ensembl gene sequence',
        url  => sprintf('https://www.ensembl.org/Homo_sapiens/Gene/Sequence?g=%s', $value),
      }
    ])];
  }

  if(my $value = $self->db_result->{"curated_ncbi_gene"} ){
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://view.ncbi.nlm.nih.gov/gene/$value", source => 'HGNC', type => 'NCBI Gene')];
  }
  elsif($value = $self->db_result->{"derived_ncbi_gene"} ){
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://view.ncbi.nlm.nih.gov/gene/$value", source => 'NCBI', type => 'NCBI Gene')];
  }

  if(my $value = $self->db_result->{"derived_ucsc_gene"} ){
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://genome.cse.ucsc.edu/cgi-bin/hgGene?org=Human&hgg_chrom=none&hgg_type=knownGene&hgg_gene=$value", source => 'UCSC', type => 'UCSC')];
  }

  if(my $value = $self->db_result->{"derived_agr_hgnc_id"}){
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => "HGNC:$value", url => "https://www.alliancegenome.org/gene/HGNC:$value", source => 'AGR', type => 'Alliance of Genome Resources')];
  }
  
  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;