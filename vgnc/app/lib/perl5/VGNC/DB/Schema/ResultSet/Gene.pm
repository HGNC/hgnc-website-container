package VGNC::DB::Schema::ResultSet::Gene;

use strict;
use warnings;

use base qw/DBIx::Class::ResultSet/;

sub previous_names {
	my $self = shift;
	my $prev_names = $self->search_related('alt_names', {
	 'nomenclature_type.type' => 'previous_name'		
	},{
		prefetch => { alt_names => {'alt_name' => 'nomenclature_type' } }
	})->all;

	return $prev_names ? $prev_names : undef
} 

1;