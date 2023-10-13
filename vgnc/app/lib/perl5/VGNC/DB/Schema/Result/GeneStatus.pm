package VGNC::DB::Schema::Result::GeneStatus;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_status');

__PACKAGE__->add_columns(
  id => {
    data_type => 'int',
    is_auto_increment => 1,
  },
  status => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 0,
  },
  display => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('id');

1;