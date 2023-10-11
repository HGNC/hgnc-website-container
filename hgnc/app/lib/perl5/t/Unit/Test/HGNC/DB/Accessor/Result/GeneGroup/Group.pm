package Test::HGNC::DB::Accessor::Result::GeneGroup::Group;

use Test::Class::Moose;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Result::GeneGroup::Group' );
}

sub test_setup {
  my $test = shift;
  $test->mock_class( $test->class_name->new({
    id => 1,
    name => 'WIBBLE complexes',
    abbreviation => 'WBL',
    external_note => 'This is a load of wibble',
    pubmed_ids => '123, 456',
    aliases => 'wob, bib',
    desc_comment => 'This is only a test',
    desc_label => 'Testing',
    desc_source => 'wibble|http://www.wibble.org',
    desc_go => 'go now',
    typical_gene => 'WBL1',
    md_prot_id => 'AB845639',
    gd_hgnc_id => 1,
    genes => [qw(
      WBL1 WBL2
    )],
    subGroups => [2, 3],
    superGroups => [4, 5],
    recursiveGeneCount => 10,
    advisors => ['me'],
    resources => ['my site|http://here.com']
  }));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new          groupID        rootSymbol          groupName
    comments     pubmedIDs       aliases             description
    typicalGene  typicalUniProt  typicalGeneID       genes
    subGroups  superGroups   recursiveGeneCount  advisors
    resources    TO_JSON
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_groupID {
  my $test = shift;
  throws_ok {$test->mock_class->groupID(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->groupID, 1, 'retrieved the groupID correctly';
}

sub test_groupName {
  my $test = shift;
  throws_ok {$test->mock_class->groupName('Wobble')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->groupName, 'WIBBLE complexes', 'retrieved the groupName correctly';
}

sub test_rootSymbol {
  my $test = shift;
  throws_ok {$test->mock_class->rootSymbol ('WOB1')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->rootSymbol , 'WBL', 'retrieved the rootSymbol  correctly';
}

sub test_comments {
  my $test = shift;
  throws_ok {$test->mock_class->comments ('HE HE')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->comments , 'This is a load of wibble', 'retrieved the comments  correctly';
}

sub test_pubmedIDs {
  my $test = shift;
  throws_ok {$test->mock_class->pubmedIDs ('126')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->pubmedIDs , '123, 456', 'retrieved the pubmedIDs  correctly';
}

sub test_aliases {
  my $test = shift;
  throws_ok {$test->mock_class->aliases ('126')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->aliases , 'wob, bib', 'retrieved the aliases correctly';
}

sub test_description {
  my $test = shift;
  throws_ok {$test->mock_class->description({})} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->description, {
    body  => 'This is only a test',
    label => 'Testing',
    source => 'wibble',
    sourceURL => 'http://www.wibble.org',
    go => 'go now'
  }, 'retrieved the description correctly';
}

sub test_typicalGene {
  my $test = shift;
  throws_ok {$test->mock_class->typicalGene('WOB1')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->typicalGene , 'WBL1', 'retrieved the typicalGene correctly';
}

sub test_typicalUniProt {
  my $test = shift;
  throws_ok {$test->mock_class->typicalUniProt('TEST')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->typicalUniProt, 'AB845639', 'retrieved the typicalUniProt correctly';
}

sub test_typicalGeneID {
  my $test = shift;
  throws_ok {$test->mock_class->typicalGeneID(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->typicalGeneID, 1, 'retrieved the typicalGeneID correctly';
}

sub test_genes {
  my $test = shift;
  throws_ok {$test->mock_class->genes(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->genes, [qw(WBL1 WBL2)], 'retrieved the genes correctly';
}

sub test_subGroups {
  my $test = shift;
  throws_ok {$test->mock_class->subGroups(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->subGroups, [2, 3], 'retrieved the subGroups correctly';
}

sub test_superGroups {
  my $test = shift;
  throws_ok {$test->mock_class->superGroups(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->superGroups, [4, 5], 'retrieved the superGroups correctly';
}

sub test_recursiveGeneCount {
  my $test = shift;
  throws_ok {$test->mock_class->recursiveGeneCount(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->recursiveGeneCount, 10, 'retrieved the recursiveGeneCount correctly';
}

sub test_advisors {
  my $test = shift;
  throws_ok {$test->mock_class->advisors(['you'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->advisors, ['me'], 'retrieved the advisors correctly';
}

sub test_resources {
   my $test = shift;
  throws_ok {$test->mock_class->resources(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->resources, ['my site|http://here.com'], 'retrieved the resources correctly';
}

1;