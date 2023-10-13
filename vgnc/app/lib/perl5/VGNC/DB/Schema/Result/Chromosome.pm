package VGNC::DB::Schema::Result::Chromosome;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('chromosomes');

__PACKAGE__->add_columns(
  chr_id => {
    data_type => 'int',
    is_nullable => 0,
    is_auto_increment => 1,
  },
  taxon_id => {
    data_type => 'int',
    size => 8,
    is_nullable => 0,
  },
  display_name => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  coord_system => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  refseq_accession => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  genbank_accession => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },
  ensembl_accession => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  type => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  assigned_to => {
    data_type => 'int',
    is_nullable => 1,
  }
);

__PACKAGE__->set_primary_key('chr_id');

__PACKAGE__->add_unique_constraint(
  unique_sp_chr => [qw/taxon_id display_name genbank_accession/]
);

__PACKAGE__->has_one(
  'species',
  'VGNC::DB::Schema::Result::Species',
  { 'foreign.taxon_id' => 'self.taxon_id' }
);

__PACKAGE__->belongs_to(
  'editor',
  'VGNC::DB::Schema::Result::Editor',
  { 'foreign.id' => 'self.assigned_to' }
);

1;