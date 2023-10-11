package HGNC::Report::HCOP::Prediction;

use Modern::Perl '2010';
use Moose;


use namespace::autoclean;

has db_result => (
  is  => 'ro',
  isa => 'Maybe[HashRef]'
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
  isa     => 'Str',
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
  isa => 'Maybe[Int]'
);

has reciprocal => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has evidence => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  return {%this};
}

sub _taxon_lookup {
  my %display_lookup = (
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
    96151   => 'Dog',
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

  my %link_lookup = (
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
    96151   => 'Dog',
    9685   => 'Cat',
    9796   => 'Horse',
    9823   => 'Pig',
    9913   => 'Cattle',
    10090  => 'Mouse',
    10116  => 'Rat',
    13616  => 'Opossum',
    28377  => 'Anolis',
    8364   => 'Xenopus'
  );

  my %ensembl_lookup = (
    4932   => 'Saccharomyces_cerevisiae',
    284812 => 'Schizosaccharomyces_pombe',
    6239   => 'Caenorhabditis_elegans',
    7227   => 'Drosophila_melanogaster',
    7955   => 'Danio_rerio',
    9031   => 'Gallus_gallus',
    9258   => 'Ornithorhynchus_anatinus',
    9544   => 'Macaca_mulatta',
    9598   => 'Pan_troglodytes',
    9606   => 'Homo_sapiens',
    9615   => 'Canis_lupus_familiarisboxer',
    96151   => 'Canis_lupus_familiaris',
    9685   => 'Felis_catus',
    9796   => 'Equus_caballus',
    9823   => 'Sus_scrofa',
    9913   => 'Bos_taurus',
    10090  => 'Mus_musculus',
    10116  => 'Rattus_norvegicus',
    13616  => 'Monodelphis_domestica',
    28377  => 'Anolis_carolinensis',
    8364   => 'Xenopus_tropicalis'
  );

  my %inparanoid_lookup = (
    4932   => 208,
    6239   => 229,
    7227   => 242,
    7955   => 249,
    9031   => 255,
    9258   => 257,
    9544   => 260,
    9598   => 262,
    9606   => 264,
    9615   => 265,
    96151   => 265,
    9796   => 268,
    9823   => 269,
    9913   => 270,
    10090  => 128,
    10116  => 129,
    13616  => 136,
    28377  => 170,
    9685   => 121,
    284812 => 173
  );

  my %orthomcl_lookup = (
    6239   => 'cele',
    7227   => 'dmel',
    7955   => 'drer',
    9031   => 'ggal',
    9258   => 'oana',
    9544   => 'mmul',
    9598   => 'ptro',
    9606   => 'hsap',
    9615   => 'clup',
    96151   => 'clup',
    9796   => 'ecab',
    10090  => 'mmus',
    10116  => 'rnor',
    13616  => 'mdom',
    284812 => 'spom',
    4932   => 'scer'
  );

  my %ref_db_lookup = (
    10016  => 'RGD',
    7955   => 'ZFIN',
    9913   => 'BGD',
    9031   => 'CGNC',
    8364   => 'XENBASE',
    4932   => 'SGD',
    7227   => 'FLYBASE',
    6239   => 'WORMBASE',
    284812 => 'POMBASE',
    9913   => 'VGNC',
    9823   => 'VGNC',
    9685   => 'VGNC',
    9615   => 'VGNC',
    96151   => 'VGNC',
    9796   => 'VGNC',
    9544   => 'VGNC',
    9598   => 'VGNC',
  );

  my %lookup = (
    display    => \%display_lookup,
    ensembl    => \%ensembl_lookup,
    inparanoid => \%inparanoid_lookup,
    orthomcl   => \%orthomcl_lookup,
    links      => \%link_lookup,
    ref_db     => \%ref_db_lookup,
  );

  return \%lookup;
}

sub _create_evidence {
  my ( $taxon_lookup, $prediction, $query_suffix ) = @_;
  my $target_suffix = $query_suffix eq 'a' ? 'b' : 'a';
  my %support_links = (
    ensembl => 'https://www.ensembl.org/%s/multicontigview?s1=%s;g1=%s;gene=%s',
    homologene => 'https://www.ncbi.nlm.nih.gov/homologene/%s',
    oma     => 'http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=%s',
    orthodb => 'https://www.orthodb.org/?query=%s',
    panther => 'http://www.pantherdb.org/genes/gene.do?acc=%s',
    zfin => 'http://zfin.org/%s',
    inparanoid =>
'http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=%s&idtype=proteinid&all_or_selection=selection&specieslist=%s&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection',
    treefam => 'http://www.treefam.org/family/%s#tabview=tab1',
    hgnc    => '/data/gene-symbol-report/#!/hgnc_id/%s',
    orthomcl => 'https://orthomcl.org/orthomcl/app/record/group/%s',
    phylomedb => 'http://phylomedb.org/phylome_514?id=3&seqid=%s&phyid=514',
    eggnog    => 'http://eggnog5.embl.de/#/app/results?target_nogs=%s',
    pombase   => 'https://www.pombase.org/gene/%s',
    ncbi      => 'https://www.ncbi.nlm.nih.gov/kis/ortholog/%s'
  );
  my %dispatch = (
    ensembl => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url => sprintf(
          $support_links{ensembl},
          $taxon_lookup->{ensembl}->{ $prediction->{"taxon_$query_suffix"} },
          $taxon_lookup->{ensembl}->{ $prediction->{"taxon_$target_suffix"} },
          $id_b,
          $id_a
        ),
        source => 'Ensembl'
      };
    },
    homologene => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{homologene}, $id_a ),
        source => 'HomoloGene'
      };
    },
    ncbi => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{ncbi}, $id_a ),
        source => 'NCBI'
      };
    },
    treefam => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{treefam}, $id_b ),
        source => 'Treefam'
      };
    },
    oma => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{oma}, $id_a ),
        source => 'OMA'
      };
    },
    panther => sub {
      my ( $id_a, $id_b ) = @_;
      $id_b =~s/\=/%3D/g;
      $id_b =~s/\|/%7C/g;
      return {
        url    => sprintf( $support_links{panther}, $id_b ),
        source => 'Panther'
      };
    },
    orthodb => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{orthodb}, $id_a ),
        source => 'OrthoDB'
      };
    },
    eggnog => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{eggnog}, $id_a ),
        source => 'EggNOG'
      };
    },
    orthomcl => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url => sprintf(
          $support_links{orthomcl},
          $id_a
        ),
        source => 'OrthoMCL'
      };
    },
    hgnc => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{hgnc}, $id_a ),
        source => 'HGNC'
      };
    },
    inparanoid => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url => sprintf(
          $support_links{inparanoid},
          $id_b,
          $taxon_lookup->{inparanoid}->{ $prediction->{"taxon_$query_suffix"} }
        ),
        source => 'Inparanoid'
      };
    },
    phylomedb => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{phylomedb}, $id_b ),
        source => 'PhylomeDB'
      };
    },
    pombase => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{pombase}, $id_b ),
        source => 'PomBase'
      };
    },
    zfin => sub {
      my ( $id_a, $id_b ) = @_;
      return {
        url    => sprintf( $support_links{zfin}, $id_b ),
        source => 'ZFIN'
      };
    }
  );
  my @evid_sources = split m/,/, $prediction->{support};
  my @evid_ids_a   = split m/,/, $prediction->{"text_link_$query_suffix"};
  my @evid_ids_b   = split m/,/, $prediction->{"text_link_$target_suffix"};
  my @evid;
  for ( my $i = 0 ; $i < scalar @evid_sources ; $i++ ) {
    my $lc_source = lc $evid_sources[$i];

    #next if $lc_source eq 'ncbi';
    push @evid, $dispatch{$lc_source}->( $evid_ids_a[$i], $evid_ids_b[$i] );
  }
  return \@evid;
}

around BUILDARGS => sub {
  my $orig   = shift;
  my $class  = shift;
  my %params = @_;
  return $class->$orig() unless $params{suffix};
  my $prediction   = $params{db_result};
  my $tax_lookup   = _taxon_lookup();
  my $suffix       = $params{suffix} eq 'a' ? 'b' : 'a';
  my $query_suffix = $params{suffix};
  my %obj_values   = (
    db_result    => $prediction,
    species_name => $tax_lookup->{display}->{ $prediction->{"taxon_$suffix"} }
      || undef,
    tax_id             => $prediction->{"taxon_$suffix"}         || undef,
    mod_id             => $prediction->{"db_id_$suffix"}         || undef,
    ensembl_id         => $prediction->{"ensembl_$suffix"}       || undef,
    ncbi_gene_id       => $prediction->{"entrez_$suffix"}        || undef,
    vgnc_id            => $prediction->{"vgnc_$suffix"}          || undef,
    gene_symbol        => $prediction->{"symbol_$suffix"}        || 'Unknown',
    gene_symbol_source => $prediction->{"symbol_source_$suffix"} || 'Unknown',
    gene_name          => $prediction->{"name_$suffix"}          || 'Unknown',
    gene_name_source   => $prediction->{"source_name_$suffix"}   || 'Unknown',
    locus_type         => $prediction->{"locus_type_$suffix"}    || 'Unknown',
    locus_type_source  => $prediction->{"locus_source_$suffix"}  || 'Unknown',
    class              => $prediction->{"class_$suffix"}         || undef,
    chrom_location     => $prediction->{"chr_$suffix"}           || 'Unknown'
  );

  if ( $obj_values{mod_id} ) {
    $obj_values{mod_source} =
      $tax_lookup->{ref_db}->{ $prediction->{"taxon_$suffix"} },;
  }

  if ( $obj_values{gene_symbol_source} ) {
    my %source_to_url = (
      'HGNC'    => '/data/gene-symbol-report/#!/hgnc_id/%s',
      'Ensembl' => 'https://www.ensembl.org/id/%s',
      'NCBI'    => 'https://www.ncbi.nlm.nih.gov/gene/%d',
      'RGD'     => 'http://rgd.mcw.edu/tools/genes/genes_view.cgi?id=%s',
      'ZFIN'    => 'http://zfin.org/%s',
      'CGNC' => 'http://birdgenenames.org/cgnc/GeneReport?id=%s',
      'XENBASE' =>
'http://www.xenbase.org/gene/showgene.do?method=displayGeneSummary&geneId=%s',
      'MGI'     => 'http://www.informatics.jax.org/marker/%s',
      'POMBASE' => 'https://www.pombase.org/gene/%s',
      'WORMBASE' => 'https://wormbase.org/species/c_elegans/gene/%s',      
      'VGNC' =>
        'https://vertebrate.genenames.org/data/gene-symbol-report/#!/vgnc_id/%s'
    );
    if ( $obj_values{gene_symbol_source} eq 'HGNC'
      || $obj_values{gene_symbol_source} eq 'MGI'
      || $obj_values{gene_symbol_source} eq 'RGD'
      || $obj_values{gene_symbol_source} eq 'ZFIN'
      || $obj_values{gene_symbol_source} eq 'CGNC'
      || $obj_values{gene_symbol_source} eq 'XENBASE'
      || $obj_values{gene_symbol_source} eq 'WORMBASE'
      || $obj_values{gene_symbol_source} eq 'POMBASE' )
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

  $obj_values{evidence} =
    _create_evidence( $tax_lookup, $prediction, $query_suffix );

  if ( $prediction->{"ensembl_$suffix"} ) {
    $obj_values{reciprocal} =
      sprintf
      '/tools/hcop/#!/?qtax_id=%s&ttax_id=%s&qtype=ensembl&q=%s&submit=submit',
      $prediction->{"taxon_$suffix"}, $prediction->{"taxon_$query_suffix"},
      $prediction->{"ensembl_$suffix"};
  }
  elsif ( $prediction->{"entrez_$suffix"} ) {
    $obj_values{reciprocal} =
      sprintf
      '/tools/hcop/#!/?qtax_id=%s&ttax_id=%s&qtype=egene&q=%s&submit=submit',
      $prediction->{"taxon_$suffix"}, $prediction->{"taxon_$query_suffix"},
      $prediction->{"entrez_$suffix"};
  }

  foreach my $key ( keys %obj_values ) {
    delete $obj_values{$key} unless $obj_values{$key};
  }

  return $class->$orig(%obj_values);
};

sub BUILD {
  my $self = shift;
}

__PACKAGE__->meta->make_immutable;
1;
