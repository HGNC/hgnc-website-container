package HGNC::Report::Gene::ExternalResources::OtherResources;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResource;
use namespace::autoclean;

has db_result => (
  is       => 'ro',
  isa      => 'HashRef',
  required => 1
);

has resources => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]',
);

sub _split_by_comma {
  my $to_split = shift;
  if ($to_split) {
    return [ split( m/,\s+/, $to_split ) ];
  }
  return undef;
}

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

  if ( $self->db_result->{derived_uniprot} ) {
    my $values = _split_by_comma( $self->db_result->{derived_uniprot} );
    if ($values) {
      my @amigo = map {
        HGNC::Report::Gene::ExternalResource->new(
          id => sprintf( 'Search via %s', $_ ),
          url =>
            "http://amigo.geneontology.org/amigo/gene_product/UniProtKB:$_",
          source => 'AmiGO',
          type   => 'AmiGO'
          )
      } @$values;
      push @resources, \@amigo;
      my @quickGO = map {
        HGNC::Report::Gene::ExternalResource->new(
          id     => sprintf( 'Search via %s', $_ ),
          url    => "https://www.ebi.ac.uk/QuickGO/GProtein?ac=$_",
          source => 'QuickGO',
          type   => 'QuickGO'
          )
      } @$values;
      push @resources, \@quickGO;
      my @panGO = map {
        HGNC::Report::Gene::ExternalResource->new(
          id     => sprintf( 'Search via %s', $_ ),
          url    => "https://functionome.geneontology.org/gene/UniProtKB:$_",
          source => 'PAN-GO',
          type   => 'PAN-GO'
          )
      } @$values;
      push @resources, \@panGO;
    }
  }

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via NCBI Gene ID %d',
             $self->db_result->{curated_ncbi_gene}
          || $self->db_result->{derived_ncbi_gene} ),
      url => sprintf( 'http://biogps.org/gene/%s/',
             $self->db_result->{curated_ncbi_gene}
          || $self->db_result->{derived_ncbi_gene} ),
      source => 'Link only',
      type   => 'BioGPS'
    )
    ]
    if $self->db_result->{curated_ncbi_gene}
    || $self->db_result->{derived_ncbi_gene};

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via %s', $self->db_result->{symbol} ),
      url =>
        sprintf( 'http://genatlas.medecine.univ-paris5.fr/fiche.php?symbol=%s',
        $self->db_result->{symbol} ),
      source => 'Link only',
      type   => 'GENATLAS'
    )
    ]
    unless not defined $self->db_result->{locus_type}
    && $self->db_result->{locus_type} =~ m/RNA/;

  
  if ($self->db_result->{hgnc_id}){
    push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via HGNC:%s', $self->db_result->{hgnc_id} ),
      url =>
        sprintf(
        'http://www.genecards.org/cgi-bin/carddisp.pl?id_type=hgnc&id=%s',
        $self->db_result->{hgnc_id} ),
      source => 'Link only',
      type   => 'GeneCards'
    )
    ];
    push @resources, [
      HGNC::Report::Gene::ExternalResource->new(
        id => sprintf( 'Search via HGNC:%s', $self->db_result->{hgnc_id} ),
        url =>
          sprintf(
          'https://monarchinitiative.org/HGNC:%s',
          $self->db_result->{hgnc_id} ),
        source => 'Link only',
        type   => 'Monarch'
      )
    ];
  }

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via %s', $self->db_result->{symbol} ),
      url => sprintf( 'http://www.gopubmed.org/search?t=hgnc&q=%s',
        $self->db_result->{symbol} ),
      source => 'Link only',
      type   => 'GOPubmed'
    )
    ]
    unless not defined $self->db_result->{locus_type}
    && $self->db_result->{locus_type} =~ m/RNA/;

# push @resources, [
#   HGNC::Report::Gene::ExternalResource->new(
#     id     => sprintf('Search via %s', $self->db_result->{symbol}),
#     url    => sprintf('http://biodb.jp/hfs.cgi?db1=HUGO&type=GENE_SYMBOL&db2=Locusview&id=%s', $self->db_result->{symbol}),
#     source => 'Link only',
#     type   => 'H-InvDB'
#   )
# ] if $self->db_result->{symbol};

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via NCBI Gene ID %d',
             $self->db_result->{curated_ncbi_gene}
          || $self->db_result->{derived_ncbi_gene} ),
      url => sprintf( 'http://www.wikigenes.org/e/gene/e/%s.html',
             $self->db_result->{curated_ncbi_gene}
          || $self->db_result->{derived_ncbi_gene} ),
      source => 'Link only',
      type   => 'WikiGenes'
    )
    ]
    if $self->db_result->{curated_ncbi_gene}
    || $self->db_result->{derived_ncbi_gene};

  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;
