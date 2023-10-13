package VGNC::DB::Schema::Result::GeneSpecies;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_has_species');

__PACKAGE__->add_columns(
  'genefam_id' => {
    data_type => 'int',
    size => '11',
    is_nullable => 0,
  },
  'taxon_id' => {
    data_type => 'int',
    size => 8,
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('genefam_id', 'taxon_id');

__PACKAGE__->belongs_to(
  gene =>
  'VGNC::DB::Schema::Result::Gene',
  { 'foreign.genefam_id' => 'self.genefam_id'}
);

__PACKAGE__->has_one(
  species =>
  'VGNC::DB::Schema::Result::Species',
  { 'foreign.taxon_id'  => 'self.taxon_id'}
);

1;