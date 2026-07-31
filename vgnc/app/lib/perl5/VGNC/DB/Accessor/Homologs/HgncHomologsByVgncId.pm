package VGNC::DB::Accessor::Homologs::HgncHomologsByVgncId;

use Modern::Perl '2010';
use Moose;
use VGNC::DB::Accessor::Result::Homolog::Hgnc;
use VGNC::DB::Accessor::Homologs::HgncById;
use VGNC::DB::Accessor::Homologs::HgncBySymbol;
use namespace::autoclean;

has homologs => (
  is => 'ro',
  isa => 'Maybe[ArrayRef[VGNC::DB::Accessor::Result::Homolog::Hgnc]]',
);

has vgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub BUILD {
	my $self = shift;
	my $schema = $self->db_connection->schema;
  my (%seen, @homologs);

	my $gene = $schema->resultset('Gene')->search({
  	assigned_id => $self->vgnc_id
	},{ 
		prefetch => 'gene_ortholog'
	})->first;
  return unless $gene;

  my @hgnc =('hgnc_gene', 'hgnc_ortholog'); 
	my @hgnc_xrefs =  $gene->xrefs->search_related('xref', {'external_db.db_name' => { "-in" => \@hgnc }}, {prefetch => 'external_db'});
  foreach my $xref (@hgnc_xrefs){
    my $hgnc = VGNC::DB::Accessor::Homologs::HgncById->new( id => $xref->xref );
    if ($hgnc->hgnc_id && !$seen{$hgnc->hgnc_id}){
      push @homologs,  VGNC::DB::Accessor::Result::Homolog::Hgnc->new(
        hgnc_id => $hgnc->hgnc_id,
        symbol  => $hgnc->symbol,
        species => 'Human',
        speciesLatin => '( Homo sapiens)',
        source  => 'HGNC',
      );
      $seen{$hgnc->hgnc_id} = 1;
    }
  }
  
  if ( $gene->gene_ortholog && scalar keys %seen == 0 ) {
    my $hgnc = VGNC::DB::Accessor::Homologs::HgncById->new( id => $gene->gene_ortholog->db_id_a );
    if ($hgnc->hgnc_id){
      push @homologs,  VGNC::DB::Accessor::Result::Homolog::Hgnc->new(
        hgnc_id => $hgnc->hgnc_id,
        symbol  => $hgnc->symbol,
        species => 'Human',
        speciesLatin => '( Homo sapiens)',
        source  => 'VGNC',
      );  
      $seen{$hgnc->hgnc_id} = 1;
    }
	}
  
  my $symbol_hgnc = VGNC::DB::Accessor::Homologs::HgncBySymbol->new( query_symbol => $gene->assigned_symbol );
  if ($symbol_hgnc->hgnc_id && !$seen{$symbol_hgnc->hgnc_id}){
    push @homologs,  VGNC::DB::Accessor::Result::Homolog::Hgnc->new(
      hgnc_id => $symbol_hgnc->hgnc_id,
      symbol  => $symbol_hgnc->symbol,
      species => 'Human',
      speciesLatin => '( Homo sapiens)',
      source  => 'VGNC',
    );
  }
  
  $self->{homologs} = \@homologs if scalar @homologs;
}

 __PACKAGE__->meta->make_immutable;
1;
