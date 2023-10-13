package VGNC::DB::Schema::Result::AssemblyHasChr;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('assembly_has_chr');

__PACKAGE__->add_columns(
  assembly_id => {
    data_type => 'int',
    size => 11,
    is_nullable => 0,
  },
  chr_id => {
    data_type => 'int',
    size => 11,
    is_nullable => 0
  }
);

__PACKAGE__->set_primary_key('assembly_id', 'chr_id');

__PACKAGE__->has_one(
  'assembly' =>
  'VGNC::DB::Schema::Result::Assembly',
  { 'foreign.id' =>  'self.assembly_id' }
);

__PACKAGE__->has_one(
  'chr' => 
  'VGNC::DB::Schema::Result::Chromosome',
  { 'foreign.chr_id' => 'self.chr_id' }
);

1;