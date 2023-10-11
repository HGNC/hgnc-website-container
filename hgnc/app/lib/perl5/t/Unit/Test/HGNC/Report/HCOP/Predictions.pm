package Test::HGNC::Report::HCOP::Predictions;

use HGNC::Report::HCOP::Predictions;
use Test::Class::Moose;
use Module::Spy qw{spy_on};

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::HCOP::Predictions' );
}

sub test_setup {
  my $self = shift;
  my $spy = spy_on('HGNC::Report::HCOP::Prediction', 'new');
  $spy->and_returns(bless({}, 'HGNC::Report::HCOP::Prediction'));
  $self->mock_class( HGNC::Report::HCOP::Predictions->new(
    suffix => 'a',
    db_results => [{
      support => 'Ensembl',
      taxon_b => 9606
    }]
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new           dog         TO_JSON   s_cerevisiae  c_elegans  drosophila
    zebrafish     chicken     platypus  macaque       chimp      human
    horse         pig         cattle       mouse         rat        opossum
    anole_lizard  xenopus
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_s_cerevisiae {
  my $test = shift;
  throws_ok {$test->mock_class->s_cerevisiae([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->s_cerevisiae, undef, 'returns the expected s_cerevisiae value';
}

sub test_c_elegans {
  my $test = shift;
  throws_ok {$test->mock_class->c_elegans([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->c_elegans, undef, 'returns the expected c_elegans value';
}

sub test_drosophila {
  my $test = shift;
  throws_ok {$test->mock_class->drosophila([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->drosophila, undef, 'returns the expected drosophila value';
}

sub test_zebrafish {
  my $test = shift;
  throws_ok {$test->mock_class->zebrafish([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->zebrafish, undef, 'returns the expected zebrafish value';
}

sub test_chicken {
  my $test = shift;
  throws_ok {$test->mock_class->chicken([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->chicken, undef, 'returns the expected chicken value';
}

sub test_platypus {
  my $test = shift;
  throws_ok {$test->mock_class->platypus([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->platypus, undef, 'returns the expected platypus value';
}

sub test_macaque {
  my $test = shift;
  throws_ok {$test->mock_class->macaque([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->macaque, undef, 'returns the expected macaque value';
}

sub test_chimp {
  my $test = shift;
  throws_ok {$test->mock_class->chimp([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->chimp, undef, 'returns the expected chimp value';
}

sub test_human {
  my $test = shift;
  throws_ok {$test->mock_class->human([])} qr/read-only\saccessor/, 'should not act as a setter';
  is scalar @{$test->mock_class->human}, 1, 'returns the expected number of human predictions';
  foreach my $pred (@{$test->mock_class->human}){
    isa_ok $pred, 'HGNC::Report::HCOP::Prediction', 'predictions element';
  }
}

sub test_dog {
  my $test = shift;
  throws_ok {$test->mock_class->dog([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->dog, undef, 'returns the expected dog value';
}

sub test_horse {
  my $test = shift;
  throws_ok {$test->mock_class->horse([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->horse, undef, 'returns the expected horse value';
}

sub test_pig {
  my $test = shift;
  throws_ok {$test->mock_class->pig([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->pig, undef, 'returns the expected pig value';
}

sub test_cattle {
  my $test = shift;
  throws_ok {$test->mock_class->cattle([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->cattle, undef, 'returns the expected cattle value';
}

sub test_mouse {
  my $test = shift;
  throws_ok {$test->mock_class->mouse([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->mouse, undef, 'returns the expected mouse value';
}

sub test_rat {
  my $test = shift;
  throws_ok {$test->mock_class->rat([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->rat, undef, 'returns the expected rat value';
}

sub test_opossum {
  my $test = shift;
  throws_ok {$test->mock_class->opossum([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->opossum, undef, 'returns the expected opossum value';
}

sub test_anole_lizard {
  my $test = shift;
  throws_ok {$test->mock_class->anole_lizard([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->anole_lizard, undef, 'returns the expected anole_lizard value';
}

sub test_xenopus {
  my $test = shift;
  throws_ok {$test->mock_class->xenopus([])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->xenopus, undef, 'returns the expected xenopus value';
}

sub test_TO_JSON {
  my $test = shift;
  my $exp_obj = bless {}, 'HGNC::Report::HCOP::Prediction';
  cmp_deeply $test->mock_class->TO_JSON, {human => [$exp_obj]}, 'returns the expected HASH value';
}

1;