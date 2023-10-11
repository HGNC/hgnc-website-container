package Test::HGNC::Report::HCOP::ValidateInput;

use HGNC::Report::HCOP::ValidateInput;
use Test::Class::Moose;
use Module::Spy qw{spy_on};

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::HCOP::ValidateInput' );

  sub create_request {
    my ($self, $params) = @_;
    my $ap2r = bless($params, 'Apache2::Request');

    my $class = ref $ap2r;
    {# HERE BE MONSTERS!!!!!!!
      # We need to use symbolic references.
      no strict 'refs';
      # Shove the code reference into the class' symbol table.
      *{$class.'::param'} = sub {
        my $self = shift;
        my $key = shift;
        return $self->{$key};
      };
    }
    return $ap2r;
  }
}

sub test_setup {
  my $self = shift;

  my $ap2r = $self->create_request({
    q_tax_id => 9606,
    t_tax_id => 9598,
    q => 'BRAF',
    q_type => 'symbol'
  });

  $self->mock_class( HGNC::Report::HCOP::ValidateInput->new(
    request => $ap2r
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new              request         query                   query_type
    query_species    target_species  input_error             warnings
    problematic_ids  _set_species    _validate_query_string  _check_valid_species_pair
    _add_error       _add_warning
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_request {
  my $test = shift;
  throws_ok {$test->mock_class->request( bless({}, 'Apache2::Request'))} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->request, 'Apache2::Request', 'request';
}

sub test_query {
  my $test = shift;
  is $test->mock_class->query, 'BRAF', 'should return the expected query';
}

sub test_query_type {
  my $test = shift;
  is $test->mock_class->query_type, 'symbol', 'should return the expected query_type';
}

sub test_query_species {
  my $test = shift;
  is $test->mock_class->query_species, '9606', 'should return the expected query_species';
}

sub test_target_species {
  my $test = shift;
  cmp_deeply $test->mock_class->target_species, [9598], 'should return the expected target_species';
}

sub test_input_error {
  my $test = shift;
  is $test->mock_class->input_error, undef, 'should return the expected input_errors';

  my $ap2r = $test->create_request({
    q_tax_id => 9606,
    t_tax_id => 9598,
    q_type => 'symbol'
  });

  my $err_obj = HGNC::Report::HCOP::ValidateInput->new(
    request => $ap2r
  );
  isa_ok $err_obj->input_error, 'HASH', 'input_errors';
}

sub test_warnings {
  my $test = shift;
  is $test->mock_class->warnings, undef, 'should return the expected warnings';

  my $ap2r = $test->create_request({
    q_tax_id => 96,
    t_tax_id => 9598,
    q => 'BRAF',
    q_type => 'symbol'
  });

  my $err_obj = HGNC::Report::HCOP::ValidateInput->new(
    request => $ap2r
  );
  isa_ok $err_obj->warnings, 'HASH', 'warnings';
}

sub test_problematic_ids {
  my $test = shift;
  cmp_deeply $test->mock_class->problematic_ids, {}, 'should return the expected problematic_ids';
  my $ap2r = $test->create_request({
    q_tax_id => 96,
    t_tax_id => 9598,
    q => 'MGI:1',
    q_type => 'hgnc'
  });

  my $err_obj = HGNC::Report::HCOP::ValidateInput->new(
    request => $ap2r
  );
  isa_ok $err_obj->problematic_ids, 'HASH', 'problematic_ids';
}

sub test__check_valid_species_pair {
  my $test = shift;
  is $test->mock_class->_check_valid_species_pair(9606, ['all']), 1, 'should say all species are valid against human';
  is $test->mock_class->_check_valid_species_pair(9606, [9598]), 1, 'should say chimp is valid against human';
  is $test->mock_class->_check_valid_species_pair(9598, [9606]), 1, 'should say human is valid against chimp';
  is $test->mock_class->_check_valid_species_pair(9598, [9544]), 0, 'should say no human means invalid';
}

1;