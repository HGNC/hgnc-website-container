package VGNC::Report::Gene::ExternalResources::SpecialistResources;

use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResource;
use namespace::autoclean;

has db_result => (
  is       => 'ro',
  required => 1
);

has resources => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]',
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  if ( scalar keys %this ) {
    return {%this};
  }
  return undef;
}

sub BUILD {
  my $self = shift;
  my @resources;
  my @xrefs = $self->db_result->xrefs; 
  
	my @horde_xrefs =grep {$_->xref->external_db->db_name eq 'horde'} @xrefs; 
	if (scalar @horde_xrefs != 0) {
		my @arr;
  	foreach my $gene_xref (@horde_xrefs){
			my $value = $gene_xref->xref->xref;
      my $url_template = $gene_xref->xref->external_db->external_link_template;
      my $sp =  $self->db_result->get_column('species');
      $sp = 'Chimp' if $sp =~/chimpanzee/;
      $url_template =~s/###ID###/$value/;
      $url_template =~s/###SPECIES###/$sp/;
    	push @arr, HGNC::Report::Gene::ExternalResource->new(
        id => $value, 
        url => $url_template, 
        source => 'HGNC',
        type => 'Horde', 
    	);
  	}
 
 		push @resources, \@arr;		
	}
  
  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;