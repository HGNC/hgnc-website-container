package Test::HGNC::Report::Gene::ExternalResource::LsdbResource;

use HGNC::Report::Gene::ExternalResource::LsdbResource;
use Test::Class::Moose extends => 'Test::HGNC::Report::Gene::ExternalResource';

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Report::Gene::ExternalResource::LsdbResource' );
}

sub BUILD {
  my $self = shift;
  push @{$self->{class_methods}}, 'db_name';
  return $self;
};

override 'test_setup' => sub {
  my $self = shift;
  $self->mock_class( $self->class_name->new(
    source => 'test',
    id => '1',
    type => 'test',
    url => '/test',
    links => [{
      type => 'test',
      url  => '/test/test',
    }],
    db_name => 'test'
  ));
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
    db_name => 'test'
  }, 'retrieved the hash correctly for JSON';
};

sub test_db_name {
  my $test = shift;
  throws_ok {$test->mock_class->db_name('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->db_name, 'test', 'retrieved the db_name correctly';
}

1;