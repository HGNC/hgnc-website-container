package Test::HGNC::Report::Gene::ExternalResources::GeneResources;

use HGNC::Report::Gene::ExternalResources::GeneResources;
use Test::Class::Moose;
use Module::Spy qw{spy_on};

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResources::GeneResources' );
}

sub test_setup {
  my $self = shift;
  my $spy = spy_on('HGNC::Report::Gene::ExternalResource', 'new');
  $spy->and_returns(bless({}, 'HGNC::Report::Gene::ExternalResource'));
  $self->mock_class( HGNC::Report::Gene::ExternalResources::GeneResources->new(
    db_result => {
      curated_ensembl_gene => 'test',
      curated_ncbi_gene => 1,
      curated_vega_gene => 'test',
      derived_ucsc_gene => 'test'
    }
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  db_result  TO_JSON  resources
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_resources {
  my $test = shift;
  throws_ok {$test->mock_class->resources([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->resources, 'ARRAY', '... and the reference it returns';
  is scalar @{$test->mock_class->resources}, 4, 'should have 4 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->resources}; $i++){
    for (my $j=0; $j<scalar @{$test->mock_class->resources->[$i]}; $j++){
      isa_ok $test->mock_class->resources->[$i][$j], 'HGNC::Report::Gene::ExternalResource', 'the object within the arrayref';
    }
  }
}

sub test_TO_JSON {
  my $test = shift;
  ok exists $test->mock_class->TO_JSON->{resources}, 'the hash should have resources';
  is scalar @{$test->mock_class->TO_JSON->{resources}}, 4, 'should have 4 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->TO_JSON->{resources}}; $i++){
    for (my $j=0; $j<scalar @{$test->mock_class->TO_JSON->{resources}->[$i]}; $j++){
      isa_ok $test->mock_class->TO_JSON->{resources}->[$i][$j], 'HGNC::Report::Gene::ExternalResource', 'the object within the arrayref';
    }
  }
}

sub test_db_result {
  my $test = shift;
  throws_ok {$test->mock_class->db_result({})} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->db_result, 'HASH', '... and the reference it returns';
}

sub test__split_by_comma {
  my $test = shift;
  cmp_deeply HGNC::Report::Gene::_split_by_comma('a, b'), ['a', 'b'], 'splits comma separated values';
}

sub test__split_by_pipe {
  my $test = shift;
  cmp_deeply HGNC::Report::Gene::_split_by_pipe('a|b'), ['a', 'b'], 'splits pipe separated values';
}

sub test__split_by_quotes {
  my $test = shift;
  cmp_deeply HGNC::Report::Gene::_split_by_quotes('"a", "b"'), ['a', 'b'], 'splits quoted separated values';
}

1;