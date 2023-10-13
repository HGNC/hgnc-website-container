package VGNC::DB::Accessor::Homologs::HgncHomologsByVgncId;

use Modern::Perl '2010';
use Moose;
use VGNC::DB::Accessor::Result::Homolog::Hgnc;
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
  my (%seen, $hgnc, @homologs);

	my $gene = $schema->resultset('Gene')->search({
  	assigned_id => $self->vgnc_id
	},{ 
		prefetch => 'gene_ortholog'
	})->first;

  my @hgnc =('hgnc_gene', 'hgnc_ortholog'); 
	my @hgnc_xrefs =  $gene->xrefs->search_related('xref', {'external_db.db_name' => { "-in" => \@hgnc }}, {prefetch => 'external_db'});   
  foreach my $xref (@hgnc_xrefs){
    $hgnc =  $schema->resultset('Hgnc')->search({ hgnc_id => $xref->xref })->single;
    if ($hgnc && !$seen{$hgnc->id}){
      push @homologs,  VGNC::DB::Accessor::Result::Homolog::Hgnc->new(
        hgnc_id => $hgnc->hgnc_id,
        symbol  => $hgnc->hgnc_symbol,
        species => 'Human',
        speciesLatin => '( Homo sapiens)'
      );  
      $seen{$hgnc->hgnc_id} = 1;
    }
  }
  
  if ( $gene->gene_ortholog && scalar keys %seen == 0 ) {
    $hgnc = $schema->resultset('Hgnc')->search({ hgnc_id =>  $gene->gene_ortholog->db_id_a})->single;
    if ($hgnc){
      push @homologs,  VGNC::DB::Accessor::Result::Homolog::Hgnc->new(
        hgnc_id => $hgnc->hgnc_id,
        symbol  => $hgnc->hgnc_symbol,
        species => 'Human',
        speciesLatin => '( Homo sapiens)'
      );  
      $seen{$hgnc->hgnc_id} = 1;
    }
	}
  
  $hgnc = $schema->resultset('Hgnc')->search({ hgnc_symbol => $gene->assigned_symbol})->single;
  if ($hgnc && !$seen{$hgnc->id}){
    push @homologs,  VGNC::DB::Accessor::Result::Homolog::Hgnc->new(
      hgnc_id => $hgnc->hgnc_id,
      symbol  => $hgnc->hgnc_symbol,
      species => 'Human',
      speciesLatin => '( Homo sapiens)'
    );
  }
  
  $self->{homologs} = \@homologs if scalar @homologs;
}

 __PACKAGE__->meta->make_immutable;