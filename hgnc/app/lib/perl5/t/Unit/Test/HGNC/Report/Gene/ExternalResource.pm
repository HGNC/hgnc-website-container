package Test::HGNC::Report::Gene::ExternalResource;

use Test::Class::Moose;

use HGNC::Report::Gene::ExternalResource;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResource' );
  has 'class_methods' => (
    is => 'ro',
    isa => 'ArrayRef',
    default => sub {[qw(new TO_JSON source id url type links)]}
  );
}

sub test_setup {
  my $self = shift;
  $self->mock_class( $self->class_name->new(
    source => 'test',
    id => '1',
    type => 'test',
    url => '/test',
    links => [{
      type => 'test',
      url  => '/test/test',
    }]
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, @{$test->class_methods};
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
}

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id('2')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, '1', 'retrieved the id correctly';
}

sub test_source {
  my $test = shift;
  throws_ok {$test->mock_class->source('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->source, 'test', 'retrieved the source correctly';
}

sub test_type {
  my $test = shift;
  throws_ok {$test->mock_class->type('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->type, 'test', 'retrieved the type correctly';
}

sub test_url {
  my $test = shift;
  throws_ok {$test->mock_class->url('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->url, '/test', 'retrieved the url correctly';
}

sub test_links {
  my $test = shift;
  throws_ok {$test->mock_class->links([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->links, [{
    type => 'test',
    url  => '/test/test',
  }], 'retrieved the links correctly';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    source => 'test',
    id => '1',
    type => 'test',
    url => '/test',
    links => [{
      type => 'test',
      url  => '/test/test',
    }]
  }, 'retrieved the hash correctly for JSON';
}

1;