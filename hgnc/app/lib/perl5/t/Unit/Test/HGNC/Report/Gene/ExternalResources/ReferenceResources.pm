package Test::HGNC::Report::Gene::ExternalResources::ReferenceResources;

use HGNC::Report::Gene::ExternalResources::ReferenceResources;
use Test::Class::Moose;
use Module::Spy qw{spy_on};

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResources::ReferenceResources' );
}

sub test_setup {
  my $self = shift;
  my $spy = spy_on('HGNC::Report::Gene::ExternalResource', 'new');
  $spy->and_returns(bless({}, 'HGNC::Report::Gene::ExternalResource'));
  $self->mock_class( HGNC::Report::Gene::ExternalResources::ReferenceResources->new(
    db_result => {
      curated_pubmed => '12345, 12346'
    }
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  db_result pubmed_ids TO_JSON _split_by_comma
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_pubmed_ids {
  my $test = shift;
  throws_ok {$test->mock_class->pubmed_ids([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->pubmed_ids, 'ARRAY', '... and the reference it returns';
  is scalar @{$test->mock_class->pubmed_ids}, 2, 'should have 2 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->pubmed_ids}; $i++){
    isa_ok $test->mock_class->pubmed_ids->[$i], 'HGNC::Report::Gene::ExternalResource', 'the object within the arrayref';
  }
}

sub test_TO_JSON {
  my $test = shift;
  ok exists $test->mock_class->TO_JSON->{pubmed_ids}, 'the hash should have pubmed_ids';
  is scalar @{$test->mock_class->TO_JSON->{pubmed_ids}}, 2, 'should have 2 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->TO_JSON->{pubmed_ids}}; $i++){
    isa_ok $test->mock_class->TO_JSON->{pubmed_ids}->[$i], 'HGNC::Report::Gene::ExternalResource', 'the object within the arrayref';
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