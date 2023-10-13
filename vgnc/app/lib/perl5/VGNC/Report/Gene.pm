package VGNC::Report::Gene;
use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResources;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
  required => 1
);

has chromosome_location => (
	is => 'ro',
	isa => 'Str',
	builder => '_set_chr',
	lazy => 1
); 

has display_species => (
  is => 'ro',
  isa => 'Maybe[Str]',
	builder => '_set_display_species'
);

has external_resources => (
  is => 'ro',
  isa => 'Maybe[VGNC::Report::Gene::ExternalResources]',
);

has groups => (
	is => 'ro',
	isa => 'Maybe[ArrayRef]',
	builder => '_set_gene_groups'
);

has img => (
  is => 'ro',
  isa => 'Maybe[Str]',
);

has locus_group => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('locus_group');
	}
);

has locus_type => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('locus_type');
	}
);

has name => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('name');
	}
);

has status => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('status');
	}
);

has alias_names => (
	is => 'ro',
	isa => 'Maybe[ArrayRef]',
	builder => '_set_alias_names',
  lazy => 1
);

has alias_symbols => (
	is =>'ro',
	isa => 'Maybe[ArrayRef]',
	builder => '_set_alias_symbols',
  lazy => 1
);

has prev_names => (
	is =>'ro',
	isa => 'Maybe[ArrayRef]',
	builder => '_set_previous_names'
);

has prev_symbols => (
	is => 'ro',
	isa => 'Maybe[ArrayRef]',
	builder => '_set_previous_symbols'
);

has species => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('species');
	}
);

has sp_latin_name => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('latin_spp');
	}
);

has symbol => (
  is => 'ro',
  isa => 'Str',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('symbol');
	}
);

has taxon_id => (
  is => 'ro',
  isa => 'Int',
	default => sub {
		my $self = shift;
		return $self->db_result->get_column('tax_id');
	}
);

has vgnc_id => (
  is => 'ro',
  isa => 'Str',
	default => sub {
			my $self = shift;
			return $self->db_result->get_column('vgnc_id');
		}
);

sub _set_chr {
	my $self = shift; 
	my $chr = '-'; 
	my @loc = $self->db_result->locations;  
	if (scalar @loc > 0){
		return $loc[0]->location->chr->display_name;
	}  else {
		return '-';
	} 
	return $chr;
}

sub _set_display_species {
	my $self = shift;
	my $display;
	$display = $self->db_result->get_column('species') ? $self->db_result->get_column('species') : undef;
	if ($display && $self->db_result->get_column('latin_spp') ) {
		my $latin = $self->db_result->get_column('latin_spp');
		$latin =~s/_/ /g;
    $latin =~s/boxer/ - boxer/;
		$display .= " (" . ucfirst($latin) .")";
	}
	return $display;
}

sub _set_gene_groups {
	my $self = shift;
	my @groups;
	my @grp = $self->db_result->families;
	if (scalar @grp > 0) {
		foreach (@grp) {
			push @groups, { id => $_->family->id, name => $_->family->name };
		}
		return \@groups;
	} else {
		return undef;
	}
}

sub _set_previous_names {
	my $self = shift;
	my @names;
	my @prev_names = $self->db_result->prev_names;
	if (scalar @prev_names > 0) { 
		foreach (@prev_names) {
			push @names, $_->alt_name->name;
		}
		return \@names;
	} else {
		return undef;
	}
}

sub _set_previous_symbols {
	my $self = shift;
	my @symbols;
	my @prev_symbols = $self->db_result->prev_symbols;
	if (scalar @prev_symbols > 0) {
		foreach (@prev_symbols) {
			push @symbols, $_->alt_symbol->symbol;
		}
		return \@symbols;
	} else {
		return undef;
	}
}

sub _set_alias_symbols {
	my $self = shift;
	my @symbols;
	my @alias_symbols = $self->db_result->alias_symbols;
  if (scalar @alias_symbols > 0) {
		foreach (@alias_symbols) {
			push @symbols, $_->alt_symbol->symbol;
		}
		return \@symbols;
	} else {
		return undef;
	}
}

sub _set_alias_names {
	my $self = shift;
	my @names;
	my @alias_names = $self->db_result->alias_names;
	if (scalar @alias_names > 0) { 
		foreach (@alias_names) {
			push @names, $_->alt_name->name;
		}
		return \@names;
	} else {
		return undef;
	}
}

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  return { %this };
}

sub BUILD {
  my $self = shift;

  $self->alias_symbols;
  $self->alias_names;
  $self->chromosome_location;
	$self->{img} = "/img/species/thumbnails/species-". $self->db_result->get_column('tax_id')  ."-thumbnail.png";
	$self->{external_resources} = VGNC::Report::Gene::ExternalResources->new(db_result => $self->db_result);
}

__PACKAGE__->meta->make_immutable;
1;