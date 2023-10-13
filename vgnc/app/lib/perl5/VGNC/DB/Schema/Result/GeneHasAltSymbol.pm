package VGNC::DB::Schema::Result::GeneHasAltSymbol;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_alt_symbol');

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_auto_increment => 1,
  },
  'genefam_id' => {
    data_type => 'int',
    is_nullable => 0
  },
  symbol_id =>{
    data_type => 'int',
    is_nullable => 0
  }
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->add_unique_constraint(
  unique_alt_symbol => [qw/genefam_id symbol_id/]
);

__PACKAGE__->belongs_to(
  gene =>
  'VGNC::DB::Schema::Result::Gene',
  { 'foreign.genefam_id' => 'self.genefam_id' }
);

__PACKAGE__->belongs_to(
  alt_symbol =>
  'VGNC::DB::Schema::Result::AltSymbol',
  { 'foreign.id' => 'self.symbol_id' }
);

1;
