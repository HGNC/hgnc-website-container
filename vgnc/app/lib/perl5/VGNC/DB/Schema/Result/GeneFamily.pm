package VGNC::DB::Schema::Result::GeneFamily;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('family_new');

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_nullable => 0,
    is_auto_increment => 1,
  },
  'abbreviation' => {
    data_type => 'varchar',
    is_nullable => 1,
    size => 255, 
  },
  'name' => {
    data_type => 'varchar',
    size => 255,
  },
  'curator_comment' => {
   is_nullable => 1,
   data_type => 'text'
  },
  'status' => {
    data_type => 'varchar',
    is_nullable => 1,
    size => 50,
  },
  'external_note' => {
    is_nullable => 1,
    data_type => 'text'
  },
  'type' => {
    data_type => 'varchar',
    is_nullable => 1,
    size => 50,
  },
  desc_comment => {
    data_type => 'text',
    is_nullable => 1,
  },
  desc_label => {
    data_type => 'varchar',
    is_nullable => 1,
    size => 255,
  },
  desc_source => {
    data_type => 'varchar',
    is_nullable => 1,
    size => 255,
  },
  desc_go => {
    data_type => 'varchar',
    is_nullable => 1,
    size => 255,
  },
  typical_gene => {
    data_type => 'int',
    is_nullable => 1,
  },
  'editor_id' => {
    data_type => 'int',
    is_nullable => 0,
  }
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->has_many(
  family_genes => 
  'VGNC::DB::Schema::Result::GeneHasFamily',
  { 'foreign.family_id' => 'self.id' },
  {'cascade_delete' => 0}
);

__PACKAGE__->has_one(
  editor => 
  'VGNC::DB::Schema::Result::Editor',
  { 'foreign.id'  => 'self.editor_id' } 
);

__PACKAGE__->has_many(	
	subfamilies => 
	'VGNC::DB::Schema::Result::Hierarchy',
	{'foreign.parent_fam_id' => 'self.id'}
);

__PACKAGE__->has_many(	
	superfamilies => 
	'VGNC::DB::Schema::Result::Hierarchy',
	{'foreign.child_fam_id' => 'self.id'}
);

sub sqlt_deploy_hook {
  my ($self, $sqlt_table) = @_;
  $sqlt_table->add_index( name => 'fn_name_idx', fields => [qw/name/] ); 
}

__PACKAGE__->add_unique_constraint(
  unique_name => [ qw/name/ ]
);
1;