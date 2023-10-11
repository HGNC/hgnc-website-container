package Test::HGNC::DB::Accessor::GeneGroup::Group;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneGroup::Group;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneGroup::Group' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(
      id          abbreviation  name        external_note
      pubmed_ids  desc_comment  desc_label  desc_source
      desc_go     typical_gene  md_prot_id  gd_hgnc_id
      aliases
    )],
    [
      654, 'MAP3K', 'Wibble',
      undef, undef, 'Wibble',
      'Wibble', 'Wibble|https://wibble.org/', undef,
      'MAP3K1', 'Q13233', 6848, '"MEKK"'
    ]
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id group);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_group {
  my $test = shift;
  my $group = $test->mock_class->group;
  isa_ok $group, 'HGNC::DB::Accessor::Result::GeneGroup::Group', 'the object returned';
  throws_ok {$test->mock_class->group({})} qr/read-only\saccessor/, 'should not act as a setter';
}

1;