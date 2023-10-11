package Test::HGNC::Report::Gene::ExternalResources::OtherResources;

use HGNC::Report::Gene::ExternalResources::OtherResources;
use Test::Class::Moose;
use Module::Spy qw{spy_on};

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResources::OtherResources' );
}

sub test_setup {
  my $self = shift;
  my $spy = spy_on('HGNC::Report::Gene::ExternalResource', 'new');
  $spy->and_returns(bless({}, 'HGNC::Report::Gene::ExternalResource'));
  $self->mock_class( HGNC::Report::Gene::ExternalResources::OtherResources->new(
    db_result => {
      derived_uniprot => 'P012345, P012346',
      curated_ncbi_gene => 1,
      locus_type => 'Protein-coding gene',
      hgnc_id => 1,
      symbol => 'TEST'
    }
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  db_result resources TO_JSON _split_by_comma
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_resources {
  my $test = shift;
  throws_ok {$test->mock_class->resources([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->resources, 'ARRAY', '... and the reference it returns';
  is scalar @{$test->mock_class->resources}, 5, 'should have 5 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->resources}; $i++){
    for (my $j=0; $j<scalar @{$test->mock_class->resources->[$i]}; $j++){
      isa_ok $test->mock_class->resources->[$i][$j], 'HGNC::Report::Gene::ExternalResource', 'the object within the arrayref';
    }
  }
}

sub test_TO_JSON {
  my $test = shift;
  ok exists $test->mock_class->TO_JSON->{resources}, 'the hash should have resources';
  is scalar @{$test->mock_class->TO_JSON->{resources}}, 5, 'should have 5 elements in the array';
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

1;