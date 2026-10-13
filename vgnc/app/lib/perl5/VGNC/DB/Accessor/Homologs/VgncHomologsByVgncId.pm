package VGNC::DB::Accessor::Homologs::VgncHomologsByVgncId;

use Modern::Perl '2010';
use Moose;
use VGNC::DB::Accessor::Result::Homolog::Vgnc;
use VGNC::DB::Accessor::Homologs::HgncById;
use VGNC::DB::Accessor::Homologs::HgncBySymbol;
use namespace::autoclean;

has homologs => (
  is => 'ro',
  isa => 'Maybe[ArrayRef[VGNC::DB::Accessor::Result::Homolog::Vgnc]]',
);

has vgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub _normalize_hgnc_id {
  my $hgnc_id = shift;
  return undef unless defined $hgnc_id;

  $hgnc_id =~ s/^\s+|\s+$//g;
  $hgnc_id =~ s/^HGNC://i;

  return undef unless $hgnc_id =~ m/^\d+$/;
  return $hgnc_id;
}

sub _lookup_hgnc_by_id {
  my $hgnc_id = shift;
  return undef unless $hgnc_id;

  my $hgnc = VGNC::DB::Accessor::Homologs::HgncById->new( id => $hgnc_id );
  return $hgnc if $hgnc->hgnc_id;
  return undef;
}

sub _lookup_hgnc_by_symbol {
  my $symbol = shift;
  return undef unless $symbol;

  my $hgnc = VGNC::DB::Accessor::Homologs::HgncBySymbol->new( query_symbol => $symbol );
  return $hgnc if $hgnc->hgnc_id;
  return undef;
}

sub BUILD {
	my $self = shift;
	my $schema = $self->db_connection->schema;
	my (@homologs, $hgnc);
	
	my $gene = $schema->resultset('Gene')->search({
  	assigned_id => $self->vgnc_id,
	},{ 
		prefetch => [ 'gene_ortholog']
	})->first;
  return unless $gene;
  
	my @hgnc =('hgnc_gene', 'hgnc_ortholog'); 
	my @hgnc_xrefs =  $gene->xrefs->search_related('xref', {'external_db.db_name' => { "-in" => \@hgnc} }, {prefetch => 'external_db'});
	if (scalar @hgnc_xrefs > 0){ 
	  $hgnc = _lookup_hgnc_by_id( $hgnc_xrefs[0]->xref );
	}
	
  if (!$hgnc){
    if ( $gene->gene_ortholog ) {
		  $hgnc = _lookup_hgnc_by_id( $gene->gene_ortholog->db_id_a );
    }
    else {
      $hgnc = _lookup_hgnc_by_symbol( $gene->assigned_symbol );
	  } 
  }

	my @genes; 
	if ($hgnc ) {
    my $hgnc_id = $hgnc->hgnc_id;
    my $normalized_hgnc_id = _normalize_hgnc_id($hgnc_id);
    my %seen_hgnc_ids;
    my @hgnc_id_candidates = grep { defined $_ && !$seen_hgnc_ids{$_}++ } ($hgnc_id, $normalized_hgnc_id);

    my @genes1 = $schema->resultset('Gene')->search({
      assigned_symbol => $gene->assigned_symbol,
      'me.taxon_id' => { '!=' => $gene->taxon_id },
      'gene_status.status' => { -not_in => ['Pending', 'Suspended']}
    },{
      prefetch => ['gene_status', { 'gene_species' => 'species'}]
    })->all;
    
    my @genes2 = $schema->resultset('Gene')->search({
      'gene_ortholog.db_id_a' => { '-in' => \@hgnc_id_candidates },
      'me.taxon_id' => { '!=' => $gene->taxon_id },
      assigned_symbol => { '!=' => $gene->assigned_symbol },
      'gene_status.status' => { -not_in => ['Pending', 'Suspended']}
    },{
      prefetch => [ 
      'gene_status',
      'gene_ortholog',
      { 'gene_species' => 'species'}
      ]
    })->all;
    
    my @genes3 = $schema->resultset('Gene')->search({
      'xref.xref' => { '-in' => \@hgnc_id_candidates },
      'external_db.db_name' => 'hgnc_ortholog',
      'me.taxon_id' => { '!=' => $gene->taxon_id },
      assigned_symbol => { '!=' => $gene->assigned_symbol },
      'gene_status.status' => { -not_in => ['Pending', 'Suspended']}
    },{
      prefetch => [
        'gene_status',
        {'xrefs' => { 'xref' => 'external_db'}},
        { 'gene_species' => 'species'}
      ]
    })->all;
        
    @genes = (@genes1, @genes2, @genes3);    
	} else {
		@genes = $schema->resultset('Gene')->search({
      assigned_symbol => $gene->assigned_symbol,
      'me.taxon_id' => { '!=' => $gene->taxon_id },
      'gene_status.status' => { -not_in => ['Pending', 'Suspended']} 
		},{
       prefetch => ['gene_status']
    });
	}

  foreach my $gene (@genes){
    my $sp = $gene->gene_species->species;
		my $latin_species = $sp->ensembl_species_name;
		$latin_species =~s/_/ /g;	
 	 	my $species = $sp->display_name;
    my $species_latin =   "(" . ucfirst $latin_species . ")";
    push @homologs, VGNC::DB::Accessor::Result::Homolog::Vgnc->new(
      vgnc_id => $gene->assigned_id,
      hgnc_id => $self->vgnc_id,
      symbol  => $gene->assigned_symbol,
      species => $species,
      speciesLatin => $species_latin
    );
  }
	
  $self->{homologs} = \@homologs if scalar @homologs;
}

__PACKAGE__->meta->make_immutable;
