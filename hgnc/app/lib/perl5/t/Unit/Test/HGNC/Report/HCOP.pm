package Test::HGNC::Report::HCOP;

use Test::Class::Moose;
use Test::MockObject;
use HGNC::Report::HCOP;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::HCOP' );
}

sub test_setup {
  my $self = shift;
  $self->mock_class( HGNC::Report::HCOP->new(
    suffix => 'a',
    db_results => [{
      taxon_a         => 9606,
      db_id_a         => 1097,
      ensembl_a       => 'ENSG000000000000001',
      entrez_a        => 673,
      symbol_a        => 'BRAF',
      symbol_source_a => 'HGNC',
      name_a          => 'B-raf protein tyrosine kinase',
      source_name_a   => 'HGNC',
      locus_type_a    => 'Protein coding gene',
      locus_source_a  => 'HGNC',
      class_a         => 'TEST',
      chr_a           => '7'
    }]
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new          TO_JSON           predictions  ncbi_gene_id      ensembl_id
    class        mod_source        mod_id       chrom_location    locus_type_source
    locus_type   gene_name_source  gene_name    gene_symbol_link  gene_symbol_source
    gene_symbol  species_name      tax_id       db_results
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Parameters\smissing:/, 'should throw an error if required parameters are not provided';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    tax_id => 9606,
    species_name => 'Human',
    mod_id => '1097',
    mod_source => 'HGNC',
    ensembl_id => 'ENSG000000000000001',
    ncbi_gene_id => 673,
    gene_symbol => 'BRAF',
    gene_symbol_source => 'HGNC',
    gene_symbol_link => '/data/gene-symbol-report/#!/hgnc_id/1097',
    gene_name => 'B-raf protein tyrosine kinase',
    gene_name_source => 'HGNC',
    locus_type => 'Protein coding gene',
    locus_type_source => 'HGNC',
    class => 'TEST',
    chrom_location => '7',
    predictions => bless( {}, 'HGNC::Report::HCOP::Predictions' ),
  }, 'retrieved the hash correctly for JSON';
}

sub test_tax_id {
  my $test = shift;
  throws_ok {$test->mock_class->tax_id(0)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->tax_id, 9606, 'retrieved the tax_id correctly';
}

sub test_species_name {
  my $test = shift;
  throws_ok {$test->mock_class->species_name('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->species_name, 'Human', 'retrieved the species_name correctly';
}

sub test_gene_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->gene_symbol('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->gene_symbol, 'BRAF', 'retrieved the gene_symbol correctly';
}

sub test_gene_symbol_source {
  my $test = shift;
  throws_ok {$test->mock_class->gene_symbol_source('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->gene_symbol_source, 'HGNC', 'retrieved the gene_symbol_source correctly';
}

sub test_gene_symbol_link {
  my $test = shift;
  throws_ok {$test->mock_class->gene_symbol_link('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->gene_symbol_link, '/data/gene-symbol-report/#!/hgnc_id/1097', 'retrieved the gene_symbol_link correctly';
}

sub test_gene_name {
  my $test = shift;
  throws_ok {$test->mock_class->gene_name('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->gene_name, 'B-raf protein tyrosine kinase', 'retrieved the gene_name correctly';
}

sub test_gene_name_source {
  my $test = shift;
  throws_ok {$test->mock_class->gene_name_source('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->gene_name_source, 'HGNC', 'retrieved the gene_name_source correctly';
}

sub test_locus_type {
  my $test = shift;
  throws_ok {$test->mock_class->locus_type('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->locus_type, 'Protein coding gene', 'retrieved the locus_type correctly';
}

sub test_locus_type_source {
  my $test = shift;
  throws_ok {$test->mock_class->locus_type_source('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->locus_type_source, 'HGNC', 'retrieved the locus_type_source correctly';
}

sub test_chrom_location {
  my $test = shift;
  throws_ok {$test->mock_class->chrom_location('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->chrom_location, '7', 'retrieved the chrom_location correctly';
}

sub test_mod_id {
  my $test = shift;
  throws_ok {$test->mock_class->mod_id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->mod_id, '1097', 'retrieved the mod_id correctly';
}

sub test_mod_source {
  my $test = shift;
  throws_ok {$test->mock_class->mod_source('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->mod_source, 'HGNC', 'retrieved the mod_source correctly';
}

sub test_my_class {
  my $test = shift;
  throws_ok {$test->mock_class->class('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->class, 'TEST', 'retrieved the class correctly';
}

sub test_ensembl_id {
  my $test = shift;
  throws_ok {$test->mock_class->ensembl_id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->ensembl_id, 'ENSG000000000000001', 'retrieved the ensembl_id correctly';
}

sub test_ncbi_gene_id {
  my $test = shift;
  throws_ok {$test->mock_class->ncbi_gene_id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->ncbi_gene_id, 673, 'retrieved the ncbi_gene_id correctly';
}

sub test_predictions {
  my $test = shift;
  throws_ok {$test->mock_class->predictions(undef)} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->predictions, 'HGNC::Report::HCOP::Predictions';
}

sub test_db_results {
  my $test = shift;
  throws_ok {$test->mock_class->db_results([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->db_results, 'ARRAY', 'db_results';
  cmp_deeply $test->mock_class->db_results, [{
    taxon_a         => 9606,
    db_id_a         => 1097,
    ensembl_a       => 'ENSG000000000000001',
    entrez_a        => 673,
    symbol_a        => 'BRAF',
    symbol_source_a => 'HGNC',
    name_a          => 'B-raf protein tyrosine kinase',
    source_name_a   => 'HGNC',
    locus_type_a    => 'Protein coding gene',
    locus_source_a  => 'HGNC',
    class_a         => 'TEST',
    chr_a           => '7'
  }], 'retrieved the db_results correctly';
}

1;