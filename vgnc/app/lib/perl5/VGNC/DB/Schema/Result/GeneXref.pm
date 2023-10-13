package VGNC::DB::Schema::Result::GeneXref;

use strict;
use warnings;

use base qw/DBIx::Class::Core/;

__PACKAGE__->load_components(qw/TimeStamp/);

__PACKAGE__->table('gene_has_xrefs');

__PACKAGE__->add_columns(
  genefam_id => {
    data_type => 'integer',
    is_nullable => 0,
  },
  xref_id => {
    data_type => 'integer',
    is_nullable => 0
  },
  created_by => {
    data_type => 'integer',
    is_nullable => 0,
  },
  curated => {
    data_type => 'int',
    is_boolean => 1,
    false_is => ['0', '-1']
  },
  created => {
    data_type => 'date',
    set_on_create => 1,
    is_nullable => 1,
  },
  modified => {
    data_type => 'date',
    set_on_update => 1,
    is_nullable => 1,      
  }
);

__PACKAGE__->set_primary_key('genefam_id', 'xref_id', 'created_by');

__PACKAGE__->has_one(
  'gene' => 
  'VGNC::DB::Schema::Result::Genefam',
  { 'foreign.genefam_id' => 'self.genefam_id' },
  {'cascade_delete' => 0},
);

__PACKAGE__->has_one(
  'xref' => 
  'VGNC::DB::Schema::Result::Xref',
  { 'foreign.id' => 'self.xref_id'},
  {'cascade_delete' => 0}  
);

__PACKAGE__->add_unique_constraint(
  unique_genefam_xref => [qw/genefam_id xref_id/]
);

sub new {
  my ($class, $attrs) = @_;
  my $date = DateTime->now()->ymd;
  $attrs->{created} = $date unless defined $attrs->{created};
  my $new = $class->next::method($attrs);

  return $new;
}

1;
