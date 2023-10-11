package Test::HGNC::Report::Gene::ExternalResource::EnzymeResource;

use HGNC::Report::Gene::ExternalResource::EnzymeResource;
use Test::Class::Moose extends => 'Test::HGNC::Report::Gene::ExternalResource';

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResource::EnzymeResource' );
}

sub BUILD {
  my $self = shift;
  push @{$self->{class_methods}}, 'iubmb_url';
  return $self;
};

override 'test_setup' => sub {
  my $self = shift;
  super();
  $self->mock_class->{iubmb_url} = '/test';
};

override 'test_TO_JSON' => sub {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    source => 'test',
    id => '1',
    type => 'test',
    url => '/test',
    links => [{
      type => 'test',
      url  => '/test/test',
    }],
    iubmb_url => '/test'
  }, 'retrieved the hash correctly for JSON';
};

sub test_iubmb_url {
  my $test = shift;
  throws_ok {$test->mock_class->iubmb_url('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->iubmb_url, '/test', 'retrieved the iubmb_url correctly';
}

1;