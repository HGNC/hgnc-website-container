package VGNC::Report::Gene::ExternalResources::ProteinResources;

use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResource;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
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
	my @xrefs = $self->db_result->xrefs; 
  my @uniprot_xrefs = grep {$_->xref->external_db->db_name eq 'uniprot_protein'} @xrefs;  
	if (scalar @uniprot_xrefs != 0) {
		my @arr;
  	foreach my $gene_xref (@uniprot_xrefs){
			my $value = $gene_xref->xref->xref;
    	push @arr, HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://www.uniprot.org/uniprot/$value", source => 'UniProt', type => 'UniProt/Swiss-Prot', links => [
      	{
        	type => 'InterPro',
        	url  => sprintf('https://www.ebi.ac.uk/interpro/protein/UniProt/%s', $value),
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
			
	$self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;