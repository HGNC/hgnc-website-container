package VGNC::DB::Schema::Result::ExternalDB;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('database_resource');

__PACKAGE__->add_columns(
  id => {
    data_type => 'integer',
    is_auto_increment => 1,
    is_nullable => 0,
  },
  db_name => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  db_display_name => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  url => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },
  external_link_template => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1, 
  },
  priority => {
    data_type => 'integer',
    is_nullable => 1,
  },
  class => {
    data_type => 'varchar',
    size => 32,
    is_nullable => 1,
  }
);

__PACKAGE__->set_primary_key('id');



1;