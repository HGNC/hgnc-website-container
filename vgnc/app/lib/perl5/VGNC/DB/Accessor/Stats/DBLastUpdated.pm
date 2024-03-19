package VGNC::DB::Accessor::Stats::DBLastUpdated;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;

has date => (
  isa => 'Str',
  is => 'ro',
  init_arg => undef,
  lazy => 1,
  builder => '_build_date'
);

with 'VGNC::DB::Accessor';


sub _build_date {
  my $self = shift;
	# my $schema = $self->db_connection->schema;
  # my $dates = $schema->resultset('GeneHistory')->get_column('date');
  # my $date = $dates->max;
  my $raw_date = $ENV{VGNC_DATA_SUFFIX};
  my $date = substr($raw_date, 1, 4) . "-" . substr($raw_date, 6, 2) . "-" . substr($raw_date, 9, 2);
  return $date;
}

__PACKAGE__->meta->make_immutable;