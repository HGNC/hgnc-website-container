package VGNC::DB::Schema::Result::Species;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('species');

__PACKAGE__->load_components(qw/TimeStamp/);

__PACKAGE__->add_columns(
  taxon_id => {
    data_type => 'int',
    size => 8,
    is_nullable => 0,
  },
  genefam_prefix => {
    data_type => 'varchar',
    size  => 11,
    is_nullable => 1,
    default_value => '',
  },
  primary_db_table => {
    data_type => 'varchar',
    size  => 255,
    is_nullable => 1,
  },
  display_name => {
    data_type => 'varchar',
    size  => 128,
    is_nullable => 0,
  },
  ensembl_species_name => {
    data_type => 'varchar',
    size  => 128,
    is_nullable => 1,
  },
  is_live => {
    data_type => 'enum',
    is_enum => 1,
    extra =>{ list => [qw/Y N C T/]}, 
    default_value => 'C',
    is_nullable => 1,
  },
  created => {
    data_type => 'datetime',
    set_on_create => 1,
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('taxon_id');

__PACKAGE__->has_many(
  gene_species => 
  'VGNC::DB::Schema::Result::GeneSpecies',
  { 'foreign.taxon_id' => 'self.taxon_id' }
);


1;