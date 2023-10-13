package VGNC::DB::Schema::Result::GeneLocusType;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_has_locus_type');

__PACKAGE__->add_columns(
  genefam_id => {
    data_type => 'int',
    is_nullable => 0,
  },
  locus_type_id => {
    data_type => 'int',
    is_nullable => 0,
  },  
);

__PACKAGE__->set_primary_key('genefam_id');

__PACKAGE__->belongs_to(
  gene =>
 'VGNC::DB::Schema::Result::Genefam',
 { 'foreign.genefam_id' => 'self.genefam_id' }
);

__PACKAGE__->has_one(
  locus_type => 
  'VGNC::DB::Schema::Result::LocusType',
  {'foreign.id' => 'self.locus_type_id' }
);

__PACKAGE__->add_unique_constraint(
  unique_gene_locus_type => [qw/genefam_id locus_type_id/]
);

1;
