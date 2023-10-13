package VGNC::DB::Schema::Result::GeneHasAltName;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_alt_name');

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_auto_increment => 1,
  },
  'genefam_id' => {
    data_type => 'int',
    is_nullable => 0
  },
  name_id =>{
    data_type => 'int',
    is_nullable => 0
  }
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->add_unique_constraint(
  unique_alt_name => [qw/genefam_id name_id/]
);

__PACKAGE__->belongs_to(
  gene =>
  'VGNC::DB::Schema::Result::Gene',
  { 'foreign.genefam_id' => 'self.genefam_id' }
);

__PACKAGE__->belongs_to(
  alt_name =>
  'VGNC::DB::Schema::Result::AltName',
  { 'foreign.id' => 'self.name_id' }
);

1;
