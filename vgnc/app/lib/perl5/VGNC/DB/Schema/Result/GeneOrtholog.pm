package VGNC::DB::Schema::Result::GeneOrtholog;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('genefam_orthologs');

__PACKAGE__->load_components(qw/TimeStamp/);

__PACKAGE__->add_columns(
  'go_id' => {
    data_type => 'integer',
    size => 11,
    is_auto_increment => 1,
  },
  genefam_id_a => {
    data_type => 'integer',
    is_nullable => 1,
  },
  genefam_id_b => {
    data_type   => 'integer',
    is_nullable => 1,
  },
  taxon_a  => {
    data_type   => 'integer',
    size        => '11',
    is_nullable => 0,
  },
  taxon_b => {
    data_type => 'integer',
    size      => 11,
    is_nullable => 0,
  },
  db_id_a  => {
    data_type   => 'varchar',
    size        => '255',
    is_nullable => 0, 
  },
  db_id_b => {
    data_type => 'varchar',
    size      => 255,
    is_nullable => 0,
  },
  vgnc_a  => {
    data_type   => 'varchar',
    size        => '28',
    is_nullable => 0,
  },
  vgnc_b => {
    data_type => 'varchar',
    size      => 28,
    is_nullable => 0,
  },
  ensembl_a => {
    data_type => 'varchar',
    size      => 128,
    is_nullable => 1,
  },
  ensembl_b => {
    data_type   => 'varchar',
    size        => 128,
    is_nullable => 1,
  },
  entrez_a => {
    data_type => 'varchar',
    size      => 28,
    is_nullable => 1,
  },
  entrez_b => {
    data_type   => 'varchar',
    size        => 28,
    is_nullable => 1,
  },
  symbol_a => {
    data_type   => 'varchar',
    size        =>  255,
    is_nullable => 1,
  },
  symbol_b => {
    data_type   => 'varchar',
    size        => 255,
    is_nullable => 1,
  },
  symbol_source_a => {
    data_type => 'varchar',
    size      => 128,
    is_nullable => 1,
  },
  symbol_source_b => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  name_a  => {
    data_type   => 'text',
    is_nullable => 1,
  },
  name_b  => {
    data_type   => 'text',
    is_nullable => 1,
  },
  source_name_a => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  source_name_b => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1
  },
  locus_type_a => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },
  locus_type_b => {
    data_type => 'varchar',
    size => 255,
    is_nullable => 1,
  },
  locus_source_a => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  locus_source_b => {
    data_type => 'varchar',
    size => 128,
    is_nullable => 1,
  },
  class_a => {
    data_type => 'enum',
    is_enum   => 1,
    extra => { list =>[qw/Gene Approved/] },
    is_nullable => 1,
  },
  class_b => {
    data_type => 'enum',
    is_enum   => 1,
    extra => { list =>[qw/Gene Approved/] },
    is_nullable => 1,
  },
  chr_a => {
    data_type   => 'varchar',
    size        => 128,
    is_nullable => 1,
  },
  chr_b => {
    data_type   => 'varchar',
    size        => 128,
    is_nullable => 1,
  },
  support => {
    data_type => 'text',
  },
  text_link_a => {
    data_type => 'text',
  },
  text_link_b => {
    data_type => 'text',
  },
  sort_order => {
    data_type => 'int',
    is_nullable => 0
  },
  date_created => {
    data_type => 'date',
    set_on_create => 1,
    is_nullable => 1,
  },
  date_modified => {
    data_type => 'date',
    set_on_update => 1,
    is_nullable => 1,
  }
);

__PACKAGE__->set_primary_key('go_id');

__PACKAGE__->add_unique_constraint(
  unique_ortholog => [ qw/taxon_b db_id_a db_id_b ensembl_a ensembl_b entrez_a entrez_b/ ],
);

__PACKAGE__->belongs_to(
  'gene' =>
  'VGNC::DB::Schema::Result::Gene',
  {'foreign.genefam_id' => 'self.genefam_id_b' },
  { join_type => 'left' }
);

sub sqlt_deploy_hook {
  my ( $self, $sqlt_table ) = @_;
  $sqlt_table->add_index( name => 'go_dba_idx', fields => [qw/db_id_a/]);
  $sqlt_table->add_index( name => 'go_db_b_idx', fields => [qw/db_id_b/]);
  $sqlt_table->add_index( name => 'go_ensa_idx', fields => [qw/ensembl_a/]);
  $sqlt_table->add_index( name => 'go_ensb_idx', fields => [qw/ensembl_b/]);
  $sqlt_table->add_index( name => 'go_ga_idx', fields => [qw/entrez_a/]);
  $sqlt_table->add_index( name => 'go_gb_idx', fields => [qw/entrez_b/]);
}

1;

