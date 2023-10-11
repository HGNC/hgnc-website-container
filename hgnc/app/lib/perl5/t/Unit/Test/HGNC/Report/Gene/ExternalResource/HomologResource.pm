package Test::HGNC::Report::Gene::ExternalResource::HomologResource;

use HGNC::Report::Gene::ExternalResource::HomologResource;
use Test::Class::Moose extends => 'Test::HGNC::Report::Gene::ExternalResource';

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResource::HomologResource' );
}

sub BUILD {
  my $self = shift;
  push @{$self->{class_methods}}, 'symbol', 'species';
  return $self;
};

override 'test_setup' => sub {
  my $self = shift;
  super();
  $self->mock_class->{symbol} = 'test';
  $self->mock_class->{species} = 'test';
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
    symbol => 'test',
    species => 'test'
  }, 'retrieved the hash correctly for JSON';
};

sub test_symbol {
  my $test = shift;
  throws_ok {$test->mock_class->symbol('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->symbol, 'test', 'retrieved the symbol correctly';
}

sub test_species {
  my $test = shift;
  throws_ok {$test->mock_class->species('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->species, 'test', 'retrieved the species correctly';
}

1;