package VGNC::DB::Schema::Result::LocusType;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('locus_type');

__PACKAGE__->add_columns(
  id => {
    data_type => 'int',
    is_auto_increment => 1,
    is_nullable => 0,
  },
  type => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 0,
  },
  locus_group_id => {
    data_type => 'int',
    is_nullable => 0,
  }
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->has_one(
  locus_group => 
  'VGNC::DB::Schema::Result::LocusGroup',
  { 'foreign.id' => 'self.locus_group_id' }
); 

1;
