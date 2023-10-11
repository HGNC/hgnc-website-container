package Test::HGNC::Report::Gene;

use Test::Class::Moose;
use Module::Spy qw(spy_on);
use HGNC::Report::Gene;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene' );
}

sub test_setup {
  my $self = shift;
  my $spy = spy_on('HGNC::Report::Gene::ExternalResources', 'new');
  $spy->and_returns(bless({}, 'HGNC::Report::Gene::ExternalResources'));
  $self->mock_class( HGNC::Report::Gene->new(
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
    new                 db_result            hgnc_id          symbol          hcop_symbol
    name                status               prev_symbols     prev_names      alias_symbols
    alias_names         chromosome_location  locus_group      locus_type      date_approved
    date_modified       date_name_changed    groups         ambiguous       placeholder
    external_resources  TO_JSON              _split_by_comma  _split_by_pipe  _split_by_quotes
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_db_result {
  my $test = shift;
  throws_ok {$test->mock_class->db_result({})} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->db_result, 'HASH', '... and the reference it returns';
}

sub test_hgnc_id {
  my $test = shift;
  throws_ok {$test->mock_class->hgnc_id('HGNC:2')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->hgnc_id, 'HGNC:1', 'retrieved the hgnc_id correctly';
}

sub test_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->symbol('ARAF')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->symbol, 'BRAF', 'retrieved the symbol correctly';
}

sub test_hcop_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->hcop_symbol('Araf')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->hcop_symbol, 'BRAF', 'retrieved the hcop_symbol correctly';
}

sub test_name {
  my $test = shift;
  throws_ok {$test->mock_class->name('Wobble')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->name, 'Wibble', 'retrieved the name correctly';
}

sub test_status {
  my $test = shift;
  throws_ok {$test->mock_class->status('Withdrawn')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->status, 'Approved', 'retrieved the status correctly';
}

sub test_prev_symbols {
  my $test = shift;
  throws_ok {$test->mock_class->prev_symbols([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->prev_symbols, ['WBL1', 'WBL'], 'retrieved the prev_symbols correctly';
}

sub test_prev_names {
  my $test = shift;
  throws_ok {$test->mock_class->prev_names([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->prev_names, ['Wibble 1', 'Wobble 1'], 'retrieved the prev_names correctly';
}

sub test_alias_symbols {
  my $test = shift;
  throws_ok {$test->mock_class->alias_symbols([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->alias_symbols, ['wbl1', 'wbl'], 'retrieved the alias_symbols correctly';
}

sub test_alias_names {
  my $test = shift;
  throws_ok {$test->mock_class->alias_names([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->alias_names, ['wobble 1', 'wibble 1'], 'retrieved the alias_names correctly';
}

sub test_chromosome_location {
  my $test = shift;
  throws_ok {$test->mock_class->chromosome_location('Y')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->chromosome_location, 'X', 'retrieved the chromosome_location correctly';
}

sub test_locus_group {
  my $test = shift;
  throws_ok {$test->mock_class->locus_group('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->locus_group, 'protein-coding gene', 'retrieved the locus_group correctly';
}

sub test_locus_type {
  my $test = shift;
  throws_ok {$test->mock_class->locus_type('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->locus_type, 'gene with protein product', 'retrieved the locus_type correctly';
}

sub test_date_approved {
  my $test = shift;
  throws_ok {$test->mock_class->date_approved('10660101')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->date_approved, '19781031', 'retrieved the date_approved correctly';
}

sub test_date_modified {
  my $test = shift;
  throws_ok {$test->mock_class->date_modified('10660101')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->date_modified, '19781031', 'retrieved the date_modified correctly';
}

sub test_date_name_changed {
  my $test = shift;
  throws_ok {$test->mock_class->date_name_changed('10660101')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->date_name_changed, '19781031', 'retrieved the date_name_changed correctly';
}

sub test_groups {
  my $test = shift;
  throws_ok {$test->mock_class->groups([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->groups, [{
    id => 1,
    name => 'My group'
  },{
    id => 2,
    name => 'Your group'
  }], 'retrieved the groups correctly';
}

sub test_ambiguous {
  my $test = shift;
  throws_ok {$test->mock_class->ambiguous(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->ambiguous, 0, 'retrieved the ambiguous correctly';
}

sub test_placeholder {
  my $test = shift;
  throws_ok {$test->mock_class->placeholder(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->placeholder, 0, 'retrieved the placeholder correctly';
}

sub test_external_resources {
  my $test = shift;
  throws_ok {$test->mock_class->external_resources(undef)} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->external_resources, 'HGNC::Report::Gene::ExternalResources', '... and the object it returns';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    'external_resources' => bless( {}, 'HGNC::Report::Gene::ExternalResources' ),
    'ambiguous' => 0,
    'locus_group' => 'protein-coding gene',
    'status' => 'Approved',
    'locus_type' => 'gene with protein product',
    'prev_symbols' => [
                        'WBL1',
                        'WBL'
                      ],
    'alias_names' => [
                        'wobble 1',
                        'wibble 1'
                      ],
    'date_approved' => '19781031',
    'hgnc_id' => 'HGNC:1',
    'placeholder' => 0,
    'alias_symbols' => [
                          'wbl1',
                          'wbl'
                        ],
    'date_name_changed' => '19781031',
    'symbol' => 'BRAF',
    'name' => 'Wibble',
    'prev_names' => [
                      'Wibble 1',
                      'Wobble 1'
                    ],
    'date_modified' => '19781031',
    'hcop_symbol' => 'BRAF',
    'groups' => [
                    {
                      'name' => 'My group',
                      'id' => '1'
                    },
                    {
                      'name' => 'Your group',
                      'id' => '2'
                    }
                  ],
    'chromosome_location' => 'X'
  }, 'retrieved the hash correctly for JSON';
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