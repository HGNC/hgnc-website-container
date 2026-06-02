package VGNC::DB::Accessor::Gene::ReportById;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use VGNC::Report::Gene;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Gene::ReportById';

with 'VGNC::DB::Accessor';

has report => (
  is => 'ro',
  isa => 'Maybe[VGNC::Report::Gene]',
  lazy => 1,
  builder => '_build_report'
);

sub _build_report {
  my $self = shift;
	my $schema = $self->db_connection->schema;
	# $schema->storage->debug(1);
	my $gene = $schema->resultset('Gene')->search({
		'assigned_id' => 'VGNC:' . $self->id,
    'gene_status.status' => { -not_in => ['Pending', 'Suspended']  }
	},{
		select => [qw/
			genefam_id
			assigned_id
			assigned_symbol
			assigned_name
			taxon_id
			species.display_name
			species.ensembl_species_name
			locus_type.type
			locus_group.name
      gene_status.display
		/],
		as => [qw/
			genefam_id
			vgnc_id
			symbol
			name
			tax_id
			species
			latin_spp
			locus_type
			locus_group
      status
		/],
		prefetch => [
      'gene_status',
			{ gene_species => 'species' },
			{ alt_symbols => { 'alt_symbol' => 'type_prev_symbol'}},
			{ gene_locus_type => { 'locus_type' => 'locus_group' }},
			{ xrefs => {'xref' => 'external_db'}}
		],
	})->first;
		#$schema->storage->debug(0);
	if ($gene) {
        if ($gene->get_column('tax_id') == 9615){
        my $ens_xref = $gene->xrefs->search({'external_db.db_name' => 'ensembl_gene'},{prefetch => { xref => 'external_db'}})->first;
            if ($ens_xref){
                my $ens_release = $schema->resultset('EnsemblGene')->search({stable_id => $ens_xref->xref->xref},{})->get_column('ens_release')->max;
                if ($ens_release >= 105){
                $gene->set_column('latin_spp' => 'Canis_lupus_familiaris');
                } else {
                $gene->set_column('latin_spp' => 'Canis_lupus_familiarisboxer');
                }
            }
        }
		return VGNC::Report::Gene->new(
			db_result => $gene
		);
	}
	return undef;
}

__PACKAGE__->meta->make_immutable;
