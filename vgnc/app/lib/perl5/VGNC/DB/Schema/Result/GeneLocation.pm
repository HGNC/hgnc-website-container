package VGNC::DB::Schema::Result::GeneLocation;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_location');

__PACKAGE__->add_columns(
  id => {
    data_type => 'int',
    is_auto_increment => 1,
  },     
  chr_id => {
    data_type => 'int',
    is_nullable => 0,
  },
  start => {
    data_type => 'int',
    size => 10,
    is_nullable => 1,
  },
  end => {
    data_type => 'int',
    size => 10,
    is_nullable => 1,
  },
  strand => {
    data_type => 'tinyint',
    is_nullable => 1,
  },
  band => {
    data_type => 'varchar',
    size => 40,
    is_nullable => 1,
  },
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->has_one(
  chr => 
  'VGNC::DB::Schema::Result::Chromosome',
  { 'foreign.chr_id' => 'self.chr_id'} 
);

__PACKAGE__->add_unique_constraint(
  unique_gene_location => [qw/chr_id start end strand band/]
);

1;