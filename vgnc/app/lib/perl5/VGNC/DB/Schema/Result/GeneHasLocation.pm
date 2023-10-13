package VGNC::DB::Schema::Result::GeneHasLocation;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_has_location');

__PACKAGE__->add_columns(
  gene_id => {
    data_type => 'int',
    is_nullable => 0,
  },     
  source => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  location_id => {
    data_type => 'int',
    is_nullable => 0,
  },
  assembly_id => {
    data_type => 'int',
    size => 11,
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('gene_id' , 'source', 'assembly_id', 'location_id');

__PACKAGE__->has_one(
  'location' =>
  'VGNC::DB::Schema::Result::GeneLocation',
  { 'foreign.id' => 'self.location_id' }
);

__PACKAGE__->has_one(
  assembly => 
  'VGNC::DB::Schema::Result::Assembly',
  { 'foreign.id' => 'self.assembly_id' } 
);

__PACKAGE__->add_unique_constraint(
  unique_location => [qw/gene_id source assembly_id/]
 );

1;
