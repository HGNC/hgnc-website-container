package VGNC::DB::Schema::Result::Hgnc;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('hgnc');

__PACKAGE__->add_columns(
  'hgnc_id' => {
    data_type => 'varchar', 
    size => 45, 
    is_nullable => 0 
  },
  'hgnc_symbol' => {
    data_type => 'varchar',
    size => 28, 
    is_nullable => 0 
  },
  'hgnc_name' => {
    data_type => 'text',
    is_nullable => 0 
  },
  'hgnc_status' => {
    data_type => 'varchar',
    size => 300,
    is_nullable => 1,
  },
  'locus_type' => { 
    data_type => 'varchar',
    size => 45,
    is_nullable => 0 
  },
  'prev_sym' => {
    data_type => 'text',
    is_nullable => 1
  },
  'prev_name' => {
    data_type => 'text', 
    is_nullable => 1 
  },
  'sym_aliases' => {
    data_type => 'text',
    is_nullable => 1 
  },
  'chr_band' => {
    data_type => 'varchar',
    size => 45,
    is_nullable => 1
  },
  'entrez_gene_id' => {
    data_type => 'varchar',
    size => 28,
    is_nullable => 1
  },
  'ensembl_id' => {
    data_type => 'varchar',
    size => 28, 
    is_nullable => 1 
  },
  'uniprot_id' => {
    data_type => 'varchar',
    size => 28,
    is_nullable => 1,
  },
  'date_mod' => {
    data_type => 'date',
    is_nullable => 1,
  },
  'date_sym_mod' => {
    data_type => 'date',
    is_nullable => 1,  
  },
  'date_name_mod' => {
    data_type => 'date',
    is_nullable => 1,
  },
  'sym_human_only' => {
    data_type => 'bool',
    is_nullable => 1,
  },
  'name_human_only' => {
    data_type => 'bool',
    is_nullable => 1,
  }
);

__PACKAGE__->set_primary_key('hgnc_id');

sub sqlt_deploy_hook {
  my ($self, $sqlt_table) = @_;

  $sqlt_table->add_index( name => 'h_ens_idx', fields => [qw/ensembl_id/] );
  $sqlt_table->add_index( name => 'h_eg_idx', fields => [qw/entrez_gene_id/] );
  $sqlt_table->add_index( name => 'h_sym_idx', fields => [qw/hgnc_symbol/] );
}

sub update_sym_human_only {
  my ($self, $value) = @_;
  $self->update({ sym_human_only => $value });
}

sub update_name_human_only {
  my ($self, $value) = @_;
  $self->update({ name_human_only => $value });
}

1;