package HGNC::DB::Accessor::HCOP::Symbols;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally;
use Carp qw(croak);
use HGNC::Report::Warning;
use namespace::autoclean;

has error => (
  is => 'rw',
  isa => 'Maybe[HGNC::Report::Warning]'
);

has suffix => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has query => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has taxon_id => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has symbols => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
  lazy => 1,
  init_arg => undef,
  builder => '_build_symbols'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  my $symbol_col = sprintf 'symbol_%s', $self->suffix;
  my $tax_col = sprintf 'taxon_%s', $self->suffix;
  return qq{
    SELECT distinct $symbol_col as symbol
    FROM hcop_orthologs
    WHERE $symbol_col LIKE ?
    AND $tax_col = ?
  };
}

sub _build_symbols {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->query, $self->taxon_id);
  my @data = @{$sth->fetchall_arrayref({})};
  if(scalar keys %{$data[0]}){
    my @report;
    foreach my $row (@data){
      push @report, $row->{symbol};
    }
    @report = nsort @report;
    $sth->finish;
    return \@report;
  }
  else{
    my $message = sprintf 'Cannot find %s for %d', $self->query, $self->taxon_id;
    $self->error(HGNC::Report::Warning->new(
        warn => 'NOT FOUND',
        message => $message
    ));
    $sth->finish;
    return undef;
  }
}

sub BUILD {
  my $self = shift;
  $self->symbols;
  return $self;
}
__PACKAGE__->meta->make_immutable;