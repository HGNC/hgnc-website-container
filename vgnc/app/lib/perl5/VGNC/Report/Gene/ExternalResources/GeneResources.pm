package VGNC::Report::Gene::ExternalResources::GeneResources;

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
	my $sp = $self->db_result->get_column('latin_spp');
	my @xrefs = $self->db_result->xrefs; 

  my @ens_xref = grep {$_->xref->external_db->db_name eq 'ensembl_gene'} @xrefs;
  if(scalar @ens_xref > 0){
		my $value = $ens_xref[0]->xref->xref;
		my $curated = $ens_xref[0]->curated == 1 ? 'HGNC' : 'Ensembl';
    push @resources, [VGNC::Report::Gene::ExternalResource->new(id => $value, url => "https://www.ensembl.org/$sp/Gene/Summary?g=$value", source => $curated, type => 'Ensembl', links => [
      {
        type => 'Ensembl region in detail',
        url  => sprintf('https://www.ensembl.org/%s/Location/View?db=core;g=%s', $sp, $value),
      },
      {
        type => 'Ensembl gene sequence',
        url  => sprintf('https://www.ensembl.org/%s/Gene/Sequence?g=%s', $sp, $value),
      }
    ])];
  }

  my @ncbi_xref = grep {$_->xref->external_db->db_name eq 'ncbi_gene'} @xrefs; 
	if(scalar @ncbi_xref > 0){
		my $value = $ncbi_xref[0]->xref->xref;
		my $curated = $ncbi_xref[0]->curated == 1 ? 'HGNC' : 'NCBI';
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://view.ncbi.nlm.nih.gov/gene/$value", source => $curated, type => 'NCBI Gene')];		
	}
 
	my @bgd_xref = grep {$_->xref->external_db->db_name eq 'bgd_gene'} @xrefs; 
	if (scalar @bgd_xref > 0){
		my $value = $bgd_xref[0]->xref->xref;
		my $curated = $bgd_xref[0]->curated == 1 ? 'HGNC' : 'BGD';
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://bovinegenome.org/genepages/btau40/genes/$value", source => $curated, type => 'BGD Gene')];		
	}
  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;