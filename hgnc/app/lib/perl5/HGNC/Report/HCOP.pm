package HGNC::Report::HCOP;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::HCOP::Predictions;
use HGNC::Exception::IncompleteParameters;

use namespace::autoclean;

has db_results => (
  is       => 'ro',
  isa      => 'ArrayRef',
  required => 1
);

has tax_id => (
  is       => 'ro',
  isa      => 'Int',
  required => 1
);

has species_name => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has gene_symbol => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has gene_symbol_source => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has gene_symbol_link => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has gene_name => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has gene_name_source => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has locus_type => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has locus_type_source => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has chrom_location => (
  is      => 'ro',
  isa     => 'Maybe[Str]',
  default => 'Unknown'
);

has mod_id => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has mod_source => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has class => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has ensembl_id => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has vgnc_id => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has ncbi_gene_id => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has predictions => (
  is  => 'ro',
  isa => 'Maybe[HGNC::Report::HCOP::Predictions]'
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_results};
  return {%this};
}

around BUILDARGS => sub {
  my $orig   = shift;
  my $class  = shift;
  my %params = @_;

  my @errors;
  push @errors, 'db_results' unless $params{db_results}->[0];
  push @errors, 'suffix'     unless $params{suffix};
  if ( scalar @errors ) {
    my $msg = sprintf 'Parameters missing: %s', join ', ', @errors;
    HGNC::Exception::IncompleteParameters->throw(
      {
        message => $msg,
      }
    );
  }

  my $first_row        = $params{db_results}->[0];
  my $suffix           = $params{suffix};
  my %tax_id_2_species = (
    4932   => 'S.cerevisiae',
    284812 => 'S.pombe',
    6239   => 'C.elegans',
    7227   => 'Drosophila',
    7955   => 'Zebrafish',
    9031   => 'Chicken',
    9258   => 'Platypus',
    9544   => 'Macaque',
    9598   => 'Chimp',
    9606   => 'Human',
    9615   => 'Dog',
    96151  => 'Dog',
    9685   => 'Cat',
    9796   => 'Horse',
    9823   => 'Pig',
    9913   => 'Cattle',
    10090  => 'Mouse',
    10116  => 'Rat',
    13616  => 'Opossum',
    28377  => 'Anole lizard',
    8364   => 'Xenopus'
  );
  my %obj_values = (
    db_results         => $params{db_results},
    species_name       => $tax_id_2_species{
      $first_row->{"taxon_$suffix"}
    },
    tax_id             => $first_row->{"taxon_$suffix"},
    mod_id             => $first_row->{"db_id_$suffix"},
    ensembl_id         => $first_row->{"ensembl_$suffix"},
    ncbi_gene_id       => $first_row->{"entrez_$suffix"},
    gene_symbol        => $first_row->{"symbol_$suffix"} || 'NOVEL GENE',
    gene_symbol_source => $first_row->{"symbol_source_$suffix"} || 'NA',
    gene_name          => $first_row->{"name_$suffix"} || 'NOVEL GENE',
    gene_name_source   => $first_row->{"source_name_$suffix"} || 'NA',
    locus_type         => $first_row->{"locus_type_$suffix"} || 'NOT KNOWN',
    locus_type_source  => $first_row->{"locus_source_$suffix"} || 'NA',
    class              => $first_row->{"class_$suffix"},
    chrom_location     => $first_row->{"chr_$suffix"},
    predictions        => HGNC::Report::HCOP::Predictions->new(
      db_results => $params{db_results},
      suffix     => $suffix
    )
  );

  if ( $first_row->{"vgnc_$suffix"} ) {
    $obj_values{vgnc_id} = $first_row->{"vgnc_$suffix"};
  }

  if ( $obj_values{mod_id} ) {
    my %ref_db_lookup = (
      9606   => 'HGNC',
      10016  => 'RGD',
      7955   => 'ZFIN',
      9913   => 'BGD',
      9031   => 'CGNC',
      8364   => 'XENBASE',
      4932   => 'SGD',
      7227   => 'FLYBASE',
      10090  => 'MGI',
      284812 => 'PomBase',
      6239 => 'WORMBASE',      
      9913   => 'BGD'
    );
    $obj_values{mod_source} = $ref_db_lookup{ $obj_values{tax_id} };
  }

  if ( $obj_values{gene_symbol_source} ) {
    my %source_to_url = (
      'HGNC'    => '/data/gene-symbol-report/#!/hgnc_id/%s',
      'Ensembl' => 'https://www.ensembl.org/id/%s',
      'NCBI'    => 'https://www.ncbi.nlm.nih.gov/gene/%d',
      'RGD'     => 'http://rgd.mcw.edu/tools/genes/genes_view.cgi?id=%s',
      'ZFIN' =>
        'http://zfin.org/%s',
      'CGNC' => 'http://birdgenenames.org/cgnc/GeneReport?id=%s',
      'XENBASE' =>
'http://www.xenbase.org/gene/showgene.do?method=displayGeneSummary&geneId=%s',
      'MGI'     => 'http://www.informatics.jax.org/marker/%s',
      'PomBase' => 'https://www.pombase.org/gene/%s',
      'WORMBASE' => 'https://wormbase.org/species/c_elegans/gene/%s',
      'VGNC' =>
        '/vgnc/data/gene-symbol-report/#!/vgnc_id/%s'
    );
    if ( $obj_values{gene_symbol_source} eq 'HGNC'
      || $obj_values{gene_symbol_source} eq 'MGI'
      || $obj_values{gene_symbol_source} eq 'RGD'
      || $obj_values{gene_symbol_source} eq 'ZFIN'
      || $obj_values{gene_symbol_source} eq 'CGNC'
      || $obj_values{gene_symbol_source} eq 'XENBASE'
      || $obj_values{gene_symbol_source} eq 'WORMBASE'
      || $obj_values{gene_symbol_source} eq 'PomBase' )
    {
      $obj_values{gene_symbol_link} =
        sprintf $source_to_url{ $obj_values{gene_symbol_source} },
        $obj_values{mod_id};
    }
    elsif ( $obj_values{gene_symbol_source} eq 'VGNC' ) {
      $obj_values{gene_symbol_link} =
        sprintf $source_to_url{ $obj_values{gene_symbol_source} },
        $obj_values{vgnc_id};
    }
    elsif ( $obj_values{gene_symbol_source} eq 'Ensembl' ) {
      $obj_values{gene_symbol_link} =
        sprintf $source_to_url{ $obj_values{gene_symbol_source} },
        $obj_values{ensembl_id};
    }
    elsif ( $obj_values{gene_symbol_source} eq 'NCBI' ) {
      $obj_values{gene_symbol_link} =
        sprintf $source_to_url{ $obj_values{gene_symbol_source} },
        $obj_values{ncbi_gene_id};
    }
  }

  return $class->$orig(%obj_values);
};

sub BUILD {
  my $self = shift;
}

__PACKAGE__->meta->make_immutable;
1;
