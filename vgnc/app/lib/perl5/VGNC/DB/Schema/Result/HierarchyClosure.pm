package VGNC::DB::Schema::Result::HierarchyClosure;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->load_components(qw/TimeStamp/);

__PACKAGE__->table('hierarchy_closure');

__PACKAGE__->add_columns(
  'parent_fam_id' => {
    data_type => 'int',
    size => 11,
    is_nullable => 0,
  },
  'child_fam_id' => {
    data_type => 'int', 
    size => 11,
    is_nullable => 0
  },
  'distance' => {
    data_type => 'int',
    size => 11,
    is_nullable => 1,
  }
);

__PACKAGE__->set_primary_key('parent_fam_id', 'child_fam_id');

__PACKAGE__->has_one(
  parent_family => 
  'Genefam::DB::Schema::Result::GeneFamily',
  { 'foreign.id' => 'self.parent_fam_id' }
);

__PACKAGE__->has_one(
  child_family => 
  'Genefam::DB::Schema::Result::GeneFamily',
  { 'foreign.id' => 'self.child_fam_id' }
);

1;
