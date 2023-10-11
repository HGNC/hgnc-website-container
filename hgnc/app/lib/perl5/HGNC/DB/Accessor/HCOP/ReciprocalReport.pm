package HGNC::DB::Accessor::HCOP::ReciprocalReport;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::HCOP;
use HGNC::Report::Warning;
use namespace::autoclean;

has query_type => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has query_value => (
  is       => 'ro',
  isa      => 'Str',
  required => 1
);

has query_taxon => (
  is       => 'ro',
  isa      => 'Int',
  required => 1
);

has target_taxons => (
  is       => 'ro',
  isa      => 'ArrayRef',
  required => 1
);

has report => (
  is       => 'ro',
  isa      => 'Maybe[HGNC::Report::HCOP]',
  lazy     => 1,
  init_arg => undef,
  builder  => '_build_report'
);

has error => (
  is  => 'rw',
  isa => 'Maybe[HGNC::Report::Warning]'
);

with 'HGNC::DB::Accessor', 'VGNC::DB::Accessor';

sub _build_report {
  my $self = shift;
  my $sth  = $self->db_connection->dbh->prepare( $self->sql );
  $sth->execute;
  my @data = @{ $sth->fetchall_arrayref( {} ) };
  if ( scalar keys %{ $data[0] } ) {
    my $index = 0;
    foreach my $row ( @data ){
      if($row->{taxon_b} == 9615 && $row->{ensembl_b}){
        my $vgnc_sth = $self->vgnc_db_connection->dbh->prepare($self->vgnc_sql);
        $vgnc_sth->execute($row->{ensembl_b});
        my $release = $vgnc_sth->fetchrow();
        if ($release && $release <= 104){
          $data[$index]->{taxon_b} = 9615;
        } else {
          $data[$index]->{taxon_b} = 96151;
        }
      }
      $index++;
    }
    
    my $report = HGNC::Report::HCOP->new(
      db_results => \@data,
      suffix     => 'b'
    );
    return $report;
  }
  else {
    my $message = sprintf 'Cannot find %s', $self->query_value;
    $self->error(
      HGNC::Report::Warning->new(
        warn    => 'NOT FOUND',
        message => $message
      )
    );
    return undef;
  }
}

sub _build_sql {
  my $self = shift;
  my @out;
  my $target_taxon =
    ( $self->target_taxons->[0] && $self->target_taxons->[0] eq 'Any' )
    ? undef
    : join ',', @{ $self->target_taxons };

  #database columns to search for each type of query
  my $query      = $self->query_value;
  my %type2query = (
    hgnc    => [ 'db_id',   "= 'HGNC:$query'" ],
    symbol  => [ 'symbol',  "LIKE '" . uc($query) . "'" ],
    egene   => [ 'entrez',  "= '$query'" ],
    mgi     => [ 'db_id',   "= 'MGI:$query'" ],
    name    => [ 'name',    "LIKE '%$query%'" ],
    ensembl => [ 'ensembl', "= '$query'" ],
    rgd     => [ 'db_id',   "= 'RGD:$query'" ],
    sgd     => [ 'db_id',   " = '$query'" ],
    xenbase => [ 'db_id',   "= '$query'" ],
    flybase => [ 'db_id',   "= '$query'" ],
    zfin    => [ 'db_id',   "= '$query'" ],
    pombase => [ 'db_id',   "= '$query'" ],
    wormbase => [ 'db_id',   "= '$query'" ],
    vgnc     => [ 'vgnc',   "= '$query'" ],
    cgnc     => [ 'db_id',   "= 'CGNC:$query'" ],
    bgd      => [ 'db_id',   "= '$query'" ]
    
  );

  my $sql = "SELECT * FROM hcop_orthologs ";
  my ( $dbcol, $compare ) = @{ $type2query{ $self->query_type } };

  my $query_taxon = $self->query_taxon;
  my $species_limit =
    !$target_taxon
    ? "AND taxon_b = '$query_taxon'"
    : "AND taxon_b = '$query_taxon' AND taxon_a = '9606'";
  $sql .= "WHERE " . $dbcol . "_b $compare $species_limit";
  $sql .= " ORDER BY symbol_b, sort_order, symbol_a ASC";
  
  return $sql;
}

sub _build_vgnc_sql {
  my $self = shift;
  return qq{
    SELECT max(ens_release) 
    FROM ensembl_gene 
    WHERE stable_id = ?
  };
}

__PACKAGE__->meta->make_immutable;
