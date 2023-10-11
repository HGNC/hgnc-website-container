package Test::HGNC::Report::HCOP::Prediction;

use HGNC::Report::HCOP::Prediction;
use Test::Class::Moose;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::HCOP::Prediction' );
}

sub test_setup {
  my $self = shift;
  $self->mock_class(
    HGNC::Report::HCOP::Prediction->new(
      suffix    => 'a',
      db_result => {
        taxon_b         => 9606,
        db_id_b         => 'HGNC:1',
        ensembl_b       => 'ENSG00000000000123',
        entrez_b        => 10,
        symbol_b        => 'TEST',
        symbol_source_b => 'HGNC',
        name_b          => 'THIS IS A TEST',
        source_name_b   => 'HGNC',
        locus_type_b    => 'Protein-coding gene',
        locus_source_b  => 'HGNC',
        class_b         => 'test',
        chr_b           => '7',
        taxon_a         => 9598,
        support =>
'ensembl,homologene,oma,orthodb,panther,zfin,inparanoid,treefam,hgnc,orthomcl,phylomedb,eggnog',
        text_link_a => '1,1,1,1,1,1,1,1,1,1,1,1',
        text_link_b => '1,1,1,1,1,1,1,1,1,1,1,1'
      }
    )
  );
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new                 db_result         tax_id      species_name      gene_symbol
    gene_symbol_source  gene_symbol_link  gene_name   gene_name_source  locus_type
    locus_type_source   chrom_location    mod_id      mod_source        class
    ensembl_id          ncbi_gene_id      reciprocal  evidence          TO_JSON
    _taxon_lookup       _create_evidence
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok { $test->class_name->new() } qr/Attribute.*required/,
    'should throw an error if required parameters are not provided';
}

sub test_db_result {
  my $test = shift;
  throws_ok { $test->mock_class->db_result( {} ) } qr/read-only\saccessor/,
    'should not act as a setter';
  isa_ok $test->mock_class->db_result, 'HASH',
    '... and the reference it returns';
}

sub test_tax_id {
  my $test = shift;
  throws_ok { $test->mock_class->tax_id(1) } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->tax_id, 9606, 'returns the expected tax_id value';
}

sub test_species_name {
  my $test = shift;
  throws_ok { $test->mock_class->species_name('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->species_name, 'Human',
    'returns the expected species_name value';
}

sub test_gene_symbol {
  my $test = shift;
  throws_ok { $test->mock_class->gene_symbol('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->gene_symbol, 'TEST',
    'returns the expected gene_symbol value';
}

sub test_gene_symbol_source {
  my $test = shift;
  throws_ok { $test->mock_class->gene_symbol_source('') }
  qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->gene_symbol_source, 'HGNC',
    'returns the expected gene_symbol_source value';
}

sub test_gene_symbol_link {
  my $test = shift;
  throws_ok { $test->mock_class->gene_symbol_link('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->gene_symbol_link,
    '/data/gene-symbol-report/#!/hgnc_id/HGNC:1',
    'returns the expected gene_symbol_link value';
}

sub test_gene_name {
  my $test = shift;
  throws_ok { $test->mock_class->gene_name('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->gene_name, 'THIS IS A TEST',
    'returns the expected gene_name value';
}

sub test_gene_name_source {
  my $test = shift;
  throws_ok { $test->mock_class->gene_name_source('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->gene_name_source, 'HGNC',
    'returns the expected gene_name_source value';
}

sub test_locus_type {
  my $test = shift;
  throws_ok { $test->mock_class->locus_type('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->locus_type, 'Protein-coding gene',
    'returns the expected locus_type value';
}

sub test_locus_type_source {
  my $test = shift;
  throws_ok { $test->mock_class->locus_type_source('') }
  qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->locus_type_source, 'HGNC',
    'returns the expected locus_type_source value';
}

sub test_chrom_location {
  my $test = shift;
  throws_ok { $test->mock_class->chrom_location('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->chrom_location, '7',
    'returns the expected chrom_location value';
}

sub test_mod_id {
  my $test = shift;
  throws_ok { $test->mock_class->mod_id('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->mod_id, 'HGNC:1', 'returns the expected mod_id value';
}

sub test_mod_source {
  my $test = shift;
  throws_ok { $test->mock_class->mod_source('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->mod_source, undef,
    'returns the expected mod_source value';
}

sub test_my_class {
  my $test = shift;
  throws_ok { $test->mock_class->class('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->class, 'test', 'returns the expected class value';
}

sub test_ensembl_id {
  my $test = shift;
  throws_ok { $test->mock_class->ensembl_id('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->ensembl_id, 'ENSG00000000000123',
    'returns the expected ensembl_id value';
}

sub test_ncbi_gene_id {
  my $test = shift;
  throws_ok { $test->mock_class->ncbi_gene_id(0) } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->ncbi_gene_id, 10,
    'returns the expected ncbi_gene_id value';
}

sub test_reciprocal {
  my $test = shift;
  throws_ok { $test->mock_class->reciprocal('') } qr/read-only\saccessor/,
    'should not act as a setter';
  is $test->mock_class->reciprocal,
'/tools/hcop/#!/?qtax_id=9606&ttax_id=9598&qtype=ensembl&q=ENSG00000000000123&submit=submit',
    'returns the expected reciprocal value';
}

sub test_evidence {
  my $test = shift;
  throws_ok { $test->mock_class->evidence( [] ) } qr/read-only\saccessor/,
    'should not act as a setter';
  isa_ok $test->mock_class->evidence, 'ARRAY', 'evidence';
  foreach my $ev ( @{ $test->mock_class->evidence } ) {
    isa_ok $ev, 'HASH', 'evidence element';
    ok exists $ev->{url},    'HASH has a url field';
    ok exists $ev->{source}, 'HASH has a source field';
  }
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON,
    {
    'chrom_location' => '7',
    'class'          => 'test',
    'ensembl_id'     => 'ENSG00000000000123',
    'evidence'       => [
      {
        source => 'Ensembl',
        url =>
'https://www.ensembl.org/Pan_troglodytes/multicontigview?s1=Homo_sapiens;g1=1;gene=1'
      },
      {
        source => 'HomoloGene',
        url    => 'https://www.ncbi.nlm.nih.gov/homologene/1'
      },
      {
        source => 'OMA',
        url    => 'http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=1'
      },
      { source => 'OrthoDB', url => 'https://www.orthodb.org/?query=1' },
      {
        source => 'Panther',
        url    => 'http://www.pantherdb.org/genes/gene.do?acc=1'
      },
      {
        source => 'ZFIN',
        url => 'http://zfin.org/1'
      },
      {
        source => 'Inparanoid',
        url =>
'http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=1&idtype=proteinid&all_or_selection=selection&specieslist=262&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection'
      },
      {
        source => 'Treefam',
        url    => 'http://www.treefam.org/family/1#tabview=tab1'
      },
      { source => 'HGNC', url => '/data/gene-symbol-report/#!/hgnc_id/1' },
      {
        source => 'OrthoMCL',
        url => 'https://orthomcl.org/orthomcl/app/record/group/hsap|1'
      },
      {
        source => 'PhylomeDB',
        url    => 'http://phylomedb.org/phylome_514?id=3&seqid=1&phyid=514'
      },
      {
        source => 'EggNOG',
        url    => 'http://eggnogdb.embl.de/#/app/results?target_nogs=1'
      }
    ],
    'gene_name'          => 'THIS IS A TEST',
    'gene_name_source'   => 'HGNC',
    'gene_symbol'        => 'TEST',
    'gene_symbol_link'   => '/data/gene-symbol-report/#!/hgnc_id/HGNC:1',
    'gene_symbol_source' => 'HGNC',
    'locus_type'         => 'Protein-coding gene',
    'locus_type_source'  => 'HGNC',
    'mod_id'             => 'HGNC:1',
    'ncbi_gene_id'       => '10',
    'reciprocal' =>
'/tools/hcop/#!/?qtax_id=9606&ttax_id=9598&qtype=ensembl&q=ENSG00000000000123&submit=submit',
    'species_name' => 'Human',
    'tax_id'       => '9606'
    },
    'TO_JSON should return the expected hash ref';
}

sub test__taxon_lookup {
  my $test     = shift;
  my $expected = {
    display => {
      4932  => 'S.cerevisiae',
      6239  => 'C.elegans',
      7227  => 'Drosophila',
      7955  => 'Zebrafish',
      9031  => 'Chicken',
      9258  => 'Platypus',
      9544  => 'Macaque',
      9598  => 'Chimp',
      9606  => 'Human',
      9615  => 'Dog',
      9796  => 'Horse',
      9823  => 'Pig',
      9913  => 'Cattle',
      10090 => 'Mouse',
      10116 => 'Rat',
      13616 => 'Opossum',
      28377 => 'Anole lizard',
      8364  => 'Xenopus'
    },
    ensembl => {
      4932  => 'Saccharomyces_cerevisiae',
      6239  => 'Caenorhabditis_elegans',
      7227  => 'Drosophila_melanogaster',
      7955  => 'Danio_rerio',
      9031  => 'Gallus_gallus',
      9258  => 'Ornithorhynchus_anatinus',
      9544  => 'Macaca_mulatta',
      9598  => 'Pan_troglodytes',
      9606  => 'Homo_sapiens',
      9615  => 'Canis_familiaris',
      9796  => 'Equus_caballus',
      9823  => 'Sus_scrofa',
      9913  => 'Bos_taurus',
      10090 => 'Mus_musculus',
      10116 => 'Rattus_norvegicus',
      13616 => 'Monodelphis_domestica',
      28377 => 'Anolis_carolinensis',
      8364  => 'Xenopus tropicalis'
    },
    inparanoid => {
      4932  => 208,
      6239  => 229,
      7227  => 242,
      7955  => 249,
      9031  => 255,
      9258  => 257,
      9544  => 260,
      9598  => 262,
      9606  => 264,
      9615  => 265,
      9796  => 268,
      9823  => 269,
      9913  => 270,
      10090 => 128,
      10116 => 129,
      13616 => 136,
      28377 => 170
    },
    orthomcl => {
      6239  => 'cele',
      7227  => 'dmel',
      7955  => 'drer',
      9031  => 'ggal',
      9258  => 'oana',
      9544  => 'mmul',
      9598  => 'ptro',
      9606  => 'hsap',
      9615  => 'clup',
      9796  => 'ecab',
      10090 => 'mmus',
      10116 => 'rnor',
      13616 => 'mdom',
    },
    links => {
      4932  => 'S.cerevisiae',
      6239  => 'C.elegans',
      7227  => 'Drosophila',
      7955  => 'Zebrafish',
      9031  => 'Chicken',
      9258  => 'Platypus',
      9544  => 'Macaque',
      9598  => 'Chimp',
      9606  => 'Human',
      9615  => 'Dog',
      9796  => 'Horse',
      9823  => 'Pig',
      9913  => 'Cattle',
      10090 => 'Mouse',
      10116 => 'Rat',
      13616 => 'Opossum',
      28377 => 'Anolis',
      8364  => 'Xenopus'
    },
    ref_db => {
      10016 => 'RGD',
      7955  => 'ZFIN',
      9913  => 'BGD',
      9031  => 'CGNC',
      8364  => 'XENBASE',
      4932  => 'SGD',
      7227  => 'FLYBASE'
    }
  };
  cmp_deeply $test->mock_class->_taxon_lookup, $expected,
    '_taxon_lookup should return the expected hash ref';
}

sub test__create_evidence {
  my $test     = shift;
  my $look_up  = HGNC::Report::HCOP::Prediction::_taxon_lookup();
  my $evidence = HGNC::Report::HCOP::Prediction::_create_evidence(
    $look_up,
    {
      support =>
'ensembl,homologene,oma,orthodb,panther,zfin,inparanoid,treefam,hgnc,orthomcl,phylomedb,eggnog',
      text_link_a => '1,1,1,1,1,1,1,1,1,1,1,1',
      text_link_b => '1,1,1,1,1,1,1,1,1,1,1,1',
      taxon_a     => 9598,
      taxon_b     => 9606
    },
    'a'
  );
  cmp_deeply $evidence,
    [
    {
      source => 'Ensembl',
      url =>
'https://www.ensembl.org/Pan_troglodytes/multicontigview?s1=Homo_sapiens;g1=1;gene=1'
    },
    {
      source => 'HomoloGene',
      url    => 'https://www.ncbi.nlm.nih.gov/homologene/1'
    },
    {
      source => 'OMA',
      url    => 'http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=1'
    },
    { source => 'OrthoDB', url => 'https://www.orthodb.org/?query=1' },
    {
      source => 'Panther',
      url    => 'http://www.pantherdb.org/genes/gene.do?acc=1'
    },
    {
      source => 'ZFIN',
      url =>
'http://zfin.org/cgi-bin/webdriver?MIval=aa-orthoviewdetailed.apg&abbrev=tbr1&userid=GUEST&OID=1'
    },
    {
      source => 'Inparanoid',
      url =>
'http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=1&idtype=proteinid&all_or_selection=selection&specieslist=262&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection'
    },
    {
      source => 'Treefam',
      url    => 'http://www.treefam.org/family/1#tabview=tab1'
    },
    { source => 'HGNC', url => '/data/gene-symbol-report/#!/hgnc_id/1' },
    {
      source => 'OrthoMCL',
      url =>
'http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=hsap|1'
    },
    {
      source => 'PhylomeDB',
      url    => 'http://phylomedb.org/phylome_514?id=3&seqid=1&phyid=514'
    },
    {
      source => 'EggNOG',
      url    => 'http://eggnogdb.embl.de/#/app/results?target_nogs=1'
    }
    ],
    'should return the expected evidence ARRAY';
}
1;
