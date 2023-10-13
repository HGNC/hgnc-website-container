package VGNC::DB::Schema::Result::Gene;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('genefam');

__PACKAGE__->load_components(qw/TimeStamp/);

__PACKAGE__->add_columns(
  genefam_id => {
    data_type => 'int',
    is_auto_increment => 1,
  },
  taxon_id => {
    data_type => 'int',
    size => 8,
    is_nullable => 0,
  },
  assigned_id => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 0,
  },
  assigned_symbol => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 1,
  },
  assigned_name => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },
  status_id => {
    data_type => 'int',
    is_nullable => 0,
  },
  editor_id => {
    data_type => 'integer',
    size => 11,
    is_nullable => 0,
  },
  hcop_support_level => {
    data_type => 'integer',
    size => 11,
    is_nullable => 1
  }
);

__PACKAGE__->set_primary_key('genefam_id');

__PACKAGE__->add_unique_constraint(
  unique_genefam => [ qw/taxon_id assigned_symbol/ ]
);

__PACKAGE__->add_unique_constraint(
  unique_id => [qw/assigned_id/]
);

__PACKAGE__->has_one(
  gene_locus_type => 
  'VGNC::DB::Schema::Result::GeneLocusType',
  {'foreign.genefam_id' => 'self.genefam_id' } 
);

__PACKAGE__->has_one(
  gene_species => 
  'VGNC::DB::Schema::Result::GeneSpecies',
  { 'foreign.genefam_id' => 'self.genefam_id' }
);

__PACKAGE__->has_one(
  gene_status => 
  'VGNC::DB::Schema::Result::GeneStatus',
  {'foreign.id' => 'self.status_id' } 
);


__PACKAGE__->has_many(
  'alias_names',
  'VGNC::DB::Schema::Result::GeneHasAltName',
  { 'foreign.genefam_id' => 'self.genefam_id'},
	{ where => { 'nomenclature_type.type' => 'alias_name'},
	  prefetch => {'alt_name' => 'nomenclature_type'},
		order_by => { -desc => 'me.id' }
	}
);

__PACKAGE__->has_many(
  'alias_symbols',
  'VGNC::DB::Schema::Result::GeneHasAltSymbol',
  { 'foreign.genefam_id' => 'self.genefam_id'},
	{ where => { 'nomenclature_type.type' => 'alias_symbol'},
	  prefetch => {'alt_symbol' => 'nomenclature_type'},
		order_by => { -desc => 'me.id' }
	}
);

__PACKAGE__->has_many(
  'alt_names' =>
  'VGNC::DB::Schema::Result::GeneHasAltName',
  {'foreign.genefam_id' => 'self.genefam_id'},
);

__PACKAGE__->has_many(
  'alt_symbols' =>
  'VGNC::DB::Schema::Result::GeneHasAltSymbol',
  {'foreign.genefam_id' => 'self.genefam_id'}
);

__PACKAGE__->has_many(
  'families' =>
  'VGNC::DB::Schema::Result::GeneHasFamily',
  {'foreign.genefam_id' => 'self.genefam_id'},
);

__PACKAGE__->has_many(
  'locations',
  'VGNC::DB::Schema::Result::GeneHasLocation',
  {'foreign.gene_id' => 'self.genefam_id' },
	{ where => { 'source'  => { -in => [qw/HCOP Curated/] } },
		prefetch => { 'location' => 'chr'} 	 
  }
);

__PACKAGE__->has_many(
  'prev_names',
  'VGNC::DB::Schema::Result::GeneHasAltName',
  { 'foreign.genefam_id' => 'self.genefam_id'},
	{ where => { 'nomenclature_type.type' => 'previous_name'},
	  prefetch => {'alt_name' => 'nomenclature_type'},
		order_by => { -desc => 'me.id' }
	}
);

__PACKAGE__->has_many(
  'prev_symbols',
  'VGNC::DB::Schema::Result::GeneHasAltSymbol',
  { 'foreign.genefam_id' => 'self.genefam_id'},
	{ where => { 'nomenclature_type.type' => 'previous_symbol'},
	  prefetch => {'alt_symbol' => 'nomenclature_type'},
		order_by => { -desc => 'me.id' }
	}
);

__PACKAGE__->has_many(
  xrefs =>
  'VGNC::DB::Schema::Result::GeneXref',
  { 'foreign.genefam_id' => 'self.genefam_id'},
  {'cascade_delete' => 0}
);

__PACKAGE__->might_have(
  gene_ortholog =>
  'VGNC::DB::Schema::Result::GeneOrtholog',
  { 'foreign.genefam_id_b' => 'self.genefam_id' }
);

1;