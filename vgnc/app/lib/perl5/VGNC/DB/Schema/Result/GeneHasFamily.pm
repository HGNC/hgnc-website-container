package VGNC::DB::Schema::Result::GeneHasFamily;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_has_family');

__PACKAGE__->add_columns(
  'genefam_id' => {
    data_type => 'int',
    is_nullable => 0,
  },
  'family_id' => {
    data_type => 'int',
    size => 11,
    is_nullable => 0,
  },
  'url' => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },
  'custom_sort' => {
    data_type => 'varchar',
    size => 255, 
    is_nullable => 1,
  }
);

__PACKAGE__->set_primary_key('genefam_id', 'family_id');

__PACKAGE__->has_one(
  gene => 
  'VGNC::DB::Schema::Result::Gene',
  { 'foreign.genefam_id' => 'self.genefam_id' }
);

__PACKAGE__->has_one(
  family => 
  'VGNC::DB::Schema::Result::GeneFamily',
  { 'foreign.id' => 'self.family_id' },
  { 'cascade_delete' => 0 }
);

1;