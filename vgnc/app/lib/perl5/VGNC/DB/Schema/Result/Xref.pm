package VGNC::DB::Schema::Result::Xref;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('xref');

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_nullable => 0,
    is_auto_increment => 1,
  },
  external_db_id => {
    data_type => 'int',
    size => 11,
    is_nullable => 0,
  },
  xref => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 0,
  },
  status => {
    data_type => 'enum',
    is_enum => 1,
    extra => {
      list => [ qw/Current Retired Inactive ExternalReviewed ExternalUnreviewed/ ],
    },
    default_value => 'Current',
  },
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->has_one(
  'external_db',
  'VGNC::DB::Schema::Result::ExternalDB',
  { 'foreign.id' => 'self.external_db_id'},
  {'cascade_delete' => 0}
);

__PACKAGE__->has_many(
	'gene_xrefs',
	'VGNC::DB::Schema::Result::GeneXref',
  { 'foreign.xref_id' => 'self.id'},
  {'cascade_delete' => 0}
);

__PACKAGE__->add_unique_constraint(
  unique_xref => [qw/external_db_id xref/]
);

sub sqlt_deploy_hook {
  my ($self, $sqlt_table) = @_;
  $sqlt_table->add_index( name => 'x_xref_idx', fields => [qw/xref/] ); 
}

1;

