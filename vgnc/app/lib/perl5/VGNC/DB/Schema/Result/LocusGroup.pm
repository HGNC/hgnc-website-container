package VGNC::DB::Schema::Result::LocusGroup;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('locus_group');

__PACKAGE__->add_columns(
  id => {
    data_type => 'int',
    is_auto_increment => 1,
    is_nullable => 0,
  },
  name => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->has_many(
  locus_types => 
  'VGNC::DB::Schema::Result::LocusType',
  { 'foreign.locus_group_id' => 'self.id' }
); 

1;