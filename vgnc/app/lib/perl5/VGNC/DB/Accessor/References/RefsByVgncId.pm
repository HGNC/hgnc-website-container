package VGNC::DB::Accessor::References::RefsByVgncId;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has xrefs => (
  is => 'ro',
  isa => 'Maybe[Str]',
);

has vgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub BUILD {
	my $self = shift;
	my $schema = $self->db_connection->schema;
  my @genes = $schema->resultset('Gene')->search({
    assigned_id => $self->vgnc_id,
    'external_db.db_name'  => 'pubmed'
	},{
	  prefetch => {'xrefs' => { 'xref' => 'external_db'}}
	})->all;

  my @refs;
  
  foreach my $gene (@genes){ 
    foreach my $xref ($gene->xrefs){
      push @refs, $xref->xref->xref; 
    }
  }
  
  $self->{xrefs} = join ',', @refs if scalar @refs > 0;
}

__PACKAGE__->meta->make_immutable;