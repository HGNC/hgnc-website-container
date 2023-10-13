package VGNC::DB::Schema::Result::Hierarchy;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('hierarchy');

__PACKAGE__->add_columns(
  'parent_fam_id' => {
    data_type => 'int',
    size => '11',
    is_nullable => 0,
  },
  'child_fam_id' => {
    data_type => 'int',
    size => 11, 
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('parent_fam_id', 'child_fam_id');

__PACKAGE__->has_one(
  parent_family => 
  'VGNC::DB::Schema::Result::GeneFamily',
  { 'foreign.id' => 'self.parent_fam_id' }
);

__PACKAGE__->has_one(
  child_family => 
  'VGNC::DB::Schema::Result::GeneFamily',
  {'foreign.id' => 'self.child_fam_id' }
);

1;