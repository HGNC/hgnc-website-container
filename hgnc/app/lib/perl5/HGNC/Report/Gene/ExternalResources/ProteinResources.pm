package HGNC::Report::Gene::ExternalResources::ProteinResources;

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
  my @resources;
  if($self->db_result->{'derived_uniprot'}){
    my $values = _split_by_comma($self->db_result->{'derived_uniprot'});
    my @arr;
    foreach my $value (@$values){
      push @arr, HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://www.uniprot.org/uniprot/$value", source => 'UniProt', type => 'UniProt/Swiss-Prot', links => [
        {
          type => 'InterPro',
          url  => sprintf('https://www.ebi.ac.uk/interpro/protein/reviewed/%s/', $value),
        },
        {
          type => 'PDBe',
          url  => sprintf('https://www.ebi.ac.uk/pdbe/searchResults.html?display=both&term=%s', $value),
        },
        {
          type => 'Reactome',
          url  => sprintf('http://www.reactome.org/content/query?q=%s', $value),
        }
      ]);
    }
    push @resources, \@arr;
  }
  use Data::Dumper;

  if($self->db_result->{'derived_alphafold'}){
    my $values = _split_by_comma($self->db_result->{'derived_alphafold'});
    my @arr;
    foreach my $value (@$values){
      my ($sp) = $value =~ m/^AF-(.+)-F\d+$/;
      push @arr, HGNC::Report::Gene::ExternalResource->new(id => $value, url => "https://alphafold.ebi.ac.uk/entry/$sp", source => 'AlphaFold', type => 'AlphaFold', , links => []);
    }
    push @resources, \@arr;
  }

  if($self->db_result->{"curated_enzyme_comm"}){
    my $values = _split_by_comma($self->db_result->{"curated_enzyme_comm"});
    if($values){
      my @arr;
      foreach my $ec (@$values){
        my $url = 'http://www.chem.qmul.ac.uk/iubmb/enzyme/EC';
        my @ec_points = split m/\./, $ec;
        my $count = 0;
        foreach my $point (@ec_points){
          if($point ne '-'){
            $count++;
            $url .= $point;
            if($count == 4){
              $url .= '.html';
            }
            else{
              $url .= '/';
            }
          }
          else {
            last;
          }
        }
        push @arr, HGNC::Report::Gene::ExternalResource->new(id => $ec, source => 'HGNC', type => 'Enzyme Commission', links => [
          {
            type => 'Expasy',
            url  => sprintf('http://enzyme.expasy.org/EC/%s', $ec),
          },
          {
            type => 'BRENDA',
            url  => sprintf('http://www.brenda-enzymes.org/enzyme.php?ecno=%s', $ec),
          },
          {
            type => 'KEGG',
            url  => sprintf('http://www.genome.jp/dbget-bin/www_bget?ec:%s', $ec),
          },
          {
            type => 'IntEnz',
            url  => sprintf('https://www.ebi.ac.uk/intenz/query?cmd=SearchEC&ec=%s', $ec),
          },
          {
            type => 'IUBMB Enzyme Nomenclature',
            url  => 'https://www.ebi.ac.uk/intenz/query?cmd=SearchEC&ec=$url',
          }
        ]);
      }
      push @resources, \@arr;
    }
  }
  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;