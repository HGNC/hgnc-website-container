package VGNC::DB::Schema::Result::GeneHistory;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->table('gene_history');

__PACKAGE__->load_components(qw/TimeStamp/);

__PACKAGE__->add_columns(
  'id' => {
    data_type => 'int',
    is_nullable => 0,
    is_auto_increment => 1,
  },
  'log' => { 
    data_type => 'text',
    is_nullable => 1,
  },
  'date' => {
    data_type => 'date',
    is_nullable => 0,
    set_on_create => 1,
  },
  'genefam_id' => {
    data_type => 'int',
    is_nullable => 0,
  },
  'editor_id' => {
    data_type => 'int',
    is_nullable => 0,
  },
  'type_id' => {
    data_type => 'int',
    is_nullable => 0,
  },
);

__PACKAGE__->set_primary_key('id');


__PACKAGE__->might_have(
  genefam_gene => 
  'Genefam::DB::Schema::Result::Genefam',
  { 'foreign.genefam_id'  => 'self.genefam_id' },
  {'cascade_delete' => 0}  
);

__PACKAGE__->might_have(
  change_type => 
  'Genefam::DB::Schema::Result::ChangeType',
  { 'foreign.id' => 'self.type_id' },
  {'cascade_delete' => 0}
);


sub sqlt_deploy_hook {
  my ($self, $sqlt_table) = @_;
  $sqlt_table->add_index( name => 'gh_genefamid_idx', fields => [qw/genefam_id/] ); 
}

sub new {
  my ($class, $attrs) = @_;
  my $date = DateTime->now()->ymd;
  $attrs->{date} = $date unless defined $attrs->{date};
  my $new = $class->next::method($attrs);

  return $new;
}

1;

