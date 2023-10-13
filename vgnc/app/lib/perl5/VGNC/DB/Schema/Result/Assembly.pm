package VGNC::DB::Schema::Result::Assembly;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('assembly');

__PACKAGE__->add_columns(
  id => {
    data_type => 'int',
    is_auto_increment => 1,
    is_nullable => 0,
  },
  taxon_id => {
    data_type => 'int',
    size => 8,
    is_nullable => 0,
  },
  source => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  name => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  genbank_assembly_accession => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0.
  },
  refseq_assembly_accession => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  is_current => {
    data_type => 'bool',
    is_nuulable => 0,
  },
  is_vgnc_default => {
    data_type => 'bool',
    is_nullable => 0
  },
);

__PACKAGE__->set_primary_key('id');

__PACKAGE__->add_unique_constraint(
  unique_assembly => [qw/source refseq_assembly_accession/]
);

__PACKAGE__->has_many(
  'chrs',
  'VGNC::DB::Schema::Result::AssemblyHasChr',
  {'foreign.assembly_id' => 'self.id'}
);

1;