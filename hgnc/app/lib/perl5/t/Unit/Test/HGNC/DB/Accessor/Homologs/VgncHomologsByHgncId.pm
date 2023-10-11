package Test::HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId' );
}

after 'test_setup' => sub {
  my $test = shift;
  
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    ['assigned_id', 'assigned_symbol', 'species'],
    ['VGNC:1',      'TEST',            'Chimp']
  ];
  
  $test->mock_class( $test->class_name->new({
    hgnc_id => 'HGNC:1',
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(new hgnc_id homologs);
};

sub test_hgnc_id {
  my $test = shift;
  throws_ok {$test->mock_class->hgnc_id('')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->hgnc_id, 'HGNC:1', 'retrieved the hgnc_id correctly';
}

sub test_homologs {
  my $test = shift;
  throws_ok {$test->mock_class->homologs([])} qr/read-only\saccessor/, 'should not act as a setter';
  isa_ok $test->mock_class->homologs, 'ARRAY', 'homologs';
  foreach my $homolog (@{$test->mock_class->homologs}){
    isa_ok $homolog, 'HGNC::DB::Accessor::Result::Homolog::Vgnc', 'homologs element';
  }
}

1;