package Test::HGNC::Report::Gene::ExternalResources;

use Test::Class::Moose;

use HGNC::Report::Gene::ExternalResources;
use Module::Spy;
with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResources' );
}

sub test_setup {
  my $self = shift;

  my $gene_spy = spy_on('HGNC::Report::Gene::ExternalResources::GeneResources', 'new');
  $gene_spy->and_returns(bless({
    resources => []
  }, 'HGNC::Report::Gene::ExternalResources::GeneResources'));
  my $nuc_spy = spy_on('HGNC::Report::Gene::ExternalResources::NucleotideResources', 'new');
  $nuc_spy->and_returns(bless({
    resources => []
  }, 'HGNC::Report::Gene::ExternalResources::NucleotideResources'));
  my $prot_spy = spy_on('HGNC::Report::Gene::ExternalResources::ProteinResources', 'new');
  $prot_spy->and_returns(bless({
    resources => []
  }, 'HGNC::Report::Gene::ExternalResources::ProteinResources'));
  my $hom_spy = spy_on('HGNC::Report::Gene::ExternalResources::HomologResources', 'new');
  $hom_spy->and_returns(bless({
    species => []
  }, 'HGNC::Report::Gene::ExternalResources::HomologResources'));
  my $cli_spy = spy_on('HGNC::Report::Gene::ExternalResources::ClinicalResources', 'new');
  $cli_spy->and_returns(bless({
    resources => []
  }, 'HGNC::Report::Gene::ExternalResources::ClinicalResources'));
  my $ref_spy = spy_on('HGNC::Report::Gene::ExternalResources::ReferenceResources', 'new');
  $ref_spy->and_returns(bless({
     pubmed_ids => []
  }, 'HGNC::Report::Gene::ExternalResources::ReferenceResources'));
  my $spec_spy = spy_on('HGNC::Report::Gene::ExternalResources::SpecialistResources', 'new');
  $spec_spy->and_returns(bless({
    resources => []
  }, 'HGNC::Report::Gene::ExternalResources::SpecialistResources'));

  my $other_spy = spy_on('HGNC::Report::Gene::ExternalResources::OtherResources', 'new');
  $other_spy->and_returns(bless({
    resources => []
  }, 'HGNC::Report::Gene::ExternalResources::OtherResources'));

  $self->mock_class( HGNC::Report::Gene::ExternalResources->new(
    db_result => {
      prev_symbols  => 'WBL1, WBL',
      alias_symbols => 'wbl1, wbl',
      prev_names => '"Wibble 1", "Wobble 1"',
      alias_names => '"wobble 1", "wibble 1"',      
      ambiguous => 0,
      locus_group => 'protein-coding gene',
      status => 'Approved',
      locus_type => 'gene with protein product',
      date_approved => '19781031',
      date_name_changed => '19781031',
      date_modified => '19781031',
      name => 'Wibble',
      chromosome_location => 'X',
      hgnc_id => '1',
      symbol => 'BRAF',
      group_ids => '1|2',
      group_names => 'My group|Your group',
    }
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new       TO_JSON     db_result  genes        nucleotides  proteins
    homologs  references  clinical   specialists  others
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_genes {
  my $test = shift;
  throws_ok {$test->mock_class->genes([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->genes, 'ARRAY', 'genes';
}

sub test_nucleotides {
  my $test = shift;
  throws_ok {$test->mock_class->nucleotides([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->nucleotides, 'ARRAY', 'nucleotides';
}

sub test_proteins {
  my $test = shift;
  throws_ok {$test->mock_class->proteins([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->proteins, 'ARRAY', 'proteins';
}

sub test_homologs {
  my $test = shift;
  throws_ok {$test->mock_class->homologs([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->homologs, 'ARRAY', 'homologs';
}

sub test_references {
  my $test = shift;
  throws_ok {$test->mock_class->references([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->references, 'ARRAY', 'references';
}

sub test_clinical {
  my $test = shift;
  throws_ok {$test->mock_class->clinical([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->clinical, 'ARRAY', 'clinical';
}

sub test_specialists {
  my $test = shift;
  throws_ok {$test->mock_class->specialists([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->specialists, 'ARRAY', 'specialists';
}

sub test_others {
  my $test = shift;
  throws_ok {$test->mock_class->others([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->others, 'ARRAY', 'others';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    genes => [],
    nucleotides => [],
    proteins => [],
    homologs => [],
    references => [],
    clinical => [],
    specialists => [],
    others => [],
  }, 'retrieved the hash correctly for JSON';
}

1;