package VGNC::DB::Schema::Result::AltSymbol;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('alt_symbol');

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_auto_increment => 1,
  },
  symbol => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 0,
  },
  nomenclature_type_id => {
    data_type => 'int',
    is_nullable => 0,
  }
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->add_unique_constraint(
  unique_symbol => [qw/symbol nomenclature_type_id/]
);

__PACKAGE__->has_many(
  gene_with_symbol =>
  'VGNC::DB::Schema::Result::GeneHasAltName',
  { 'foreign.symbol_id' => 'self._id' }
);

__PACKAGE__->has_one(
  nomenclature_type => 
  'VGNC::DB::Schema::Result::NomenclatureType',
  { 'foreign.id' => 'self.nomenclature_type_id' }
);

__PACKAGE__->might_have(
  type_prev_symbol => 
  'VGNC::DB::Schema::Result::NomenclatureType',
  { 'foreign.id' => 'self.nomenclature_type_id' },
	{ 
		'where' => { 'foreign.type' => 'previous_symbol' },
	}
);

__PACKAGE__->might_have(
  type_alias_symbol => 
  'VGNC::DB::Schema::Result::NomenclatureType',
  { 'foreign.id' => 'self.nomenclature_type_id' },
	{ 
		'where' => { 'foreign.type' => 'alias_symbol' },
	}
);

1;
