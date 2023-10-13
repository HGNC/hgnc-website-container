package VGNC::DB::Schema::Result::EnsemblGene;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('ensembl_gene');

__PACKAGE__->add_columns(
  eg_id => {
    data_type => 'integer',
    is_nullable => 0,
    is_auto_increment => 1,
  },

  taxon_id => {
    data_type => 'integer',
    size => 8,
    is_nullable => 0,
  },

  ens_release => {
    data_type => 'integer',
    size => 8,
    is_nullable => 0,
  },

  stable_id => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 0,
  },

  locus_type => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },

  display_xref => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },

  description => {
    data_type => 'text',
    is_nullable => 1 
  },

);

__PACKAGE__->set_primary_key('eg_id', 'stable_id');

sub sqlt_deploy_hook {
  my ( $self, $sqlt_table ) = @_;
  $sqlt_table->add_index( name => 'eg_stid_idx', fields => [qw/stable_id/]);
}

__PACKAGE__->add_unique_constraint(
  unique_ens => [ qw/taxon_id ens_release stable_id/ ]
);
1;
