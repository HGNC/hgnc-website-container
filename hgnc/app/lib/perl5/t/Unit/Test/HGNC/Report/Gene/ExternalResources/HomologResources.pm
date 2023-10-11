package Test::HGNC::Report::Gene::ExternalResources::HomologResources;

use HGNC::Report::Gene::ExternalResources::HomologResources;
use Test::Class::Moose;
use Module::Spy qw{spy_on};

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResources::HomologResources' );
}

sub test_setup {
  my $self = shift;
  my $ex_spy = spy_on('HGNC::Report::Gene::ExternalResource', 'new');
  $ex_spy->and_returns(bless({}, 'HGNC::Report::Gene::ExternalResource'));
  
  my $rod_acc_spy = spy_on('HGNC::DB::Accessor::Homologs::RodentById', 'new');
  $rod_acc_spy->and_returns(bless({
    id => 1,
    symbol => 'TEST'
  }, 'HGNC::DB::Accessor::Homologs::RodentById'));

  my $vgnc_acc_spy = spy_on('HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId', 'new');
  $vgnc_acc_spy->and_returns(bless({
    homologs => [bless({
      hgnc_id => 'HGNC:1',
      vgnc_id => 'VGNC:1',
      species => 'Chimp',
      symbol => 'TEST'
    }, 'HGNC::DB::Accessor::Result::Homolog::Vgnc')],
    hgnc_id => 'HGNC:1'
  }, 'HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId'));
  
  $self->mock_class( HGNC::Report::Gene::ExternalResources::HomologResources->new(
    db_result => {
      curated_mgd_ids => 'test',
      derived_rgd_ids => 'test',
      hgnc_id => 1
    }
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  db_result species TO_JSON
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_species {
  my $test = shift;
  throws_ok {$test->mock_class->species([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->species, 'ARRAY', '... and the reference it returns';
  is scalar @{$test->mock_class->species}, 3, 'should have 3 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->species}; $i++){
    for (my $j=0; $j<scalar @{$test->mock_class->species->[$i]}; $j++){
      isa_ok $test->mock_class->species->[$i][$j], 'HGNC::Report::Gene::ExternalResource::HomologResource', 'the object within the arrayref';
    }
  }
}

sub test_TO_JSON {
  my $test = shift;
  ok exists $test->mock_class->TO_JSON->{species}, 'the hash should have species';
  is scalar @{$test->mock_class->TO_JSON->{species}}, 3, 'should have 3 elements in the array';
  for (my $i=0; $i<scalar @{$test->mock_class->TO_JSON->{species}}; $i++){
    for (my $j=0; $j<scalar @{$test->mock_class->TO_JSON->{species}->[$i]}; $j++){
      isa_ok $test->mock_class->TO_JSON->{species}->[$i][$j], 'HGNC::Report::Gene::ExternalResource::HomologResource', 'the object within the arrayref';
    }
  }
}

sub test_db_result {
  my $test = shift;
  throws_ok {$test->mock_class->db_result({})} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->db_result, 'HASH', '... and the reference it returns';
}

1;