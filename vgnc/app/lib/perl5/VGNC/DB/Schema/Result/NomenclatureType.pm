package VGNC::DB::Schema::Result::NomenclatureType;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('nomenclature_type');

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_nullable => 0,
    is_auto_increment => 1,
  },
  type => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('id');

1;