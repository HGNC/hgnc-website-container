package HGNC::DB::Accessor::Vdoc::LocationNotes;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::Report::Vdoc::LocationNote;
use namespace::autoclean;

has report => (
  is => 'ro',
  isa => 'Maybe[ArrayRef[HGNC::Report::Vdoc::LocationNote]]',
  lazy => 1,
  builder => '_build_report'
);

has limit => (
  is => 'ro',
  isa => 'Bool',
  default => 0
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  my $limit = '';
  if($self->limit) {
    $limit = q{
      AND gd_app_sym LIKE 'RP%' AND gd_locus_type LIKE '%pseudogene%' 
      AND gd_app_name LIKE '%ribosomal protein%' AND gd_status LIKE 'App%'
    };
  }
  return qq{
    SELECT gd_hgnc_id as hgnc,
            gd_app_sym as symbol,
            gd_locus_type as type, 
            COALESCE(gd_pub_eg_id, '-') as gene_id, 
            COALESCE(gd_pub_ensembl_id, '-') as ensembl_id, 
            COALESCE(gd_vega_ids, '-') as vega_id,
            COALESCE(gd_ccds_ids, '-') as ccds_id,
            gd_coord as coord
    FROM pub_hgnc
    WHERE gd_coord IS NOT NULL
    AND gd_status LIKE 'App%'
    $limit
  };
}

sub _build_report {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @data = @{$sth->fetchall_arrayref({})};
  my @notes;
  while(my $note = shift @data){
    push @notes, HGNC::Report::Vdoc::LocationNote->new(
      hgnc_id    => $note->{hgnc},
      symbol     => $note->{symbol},
      type       => $note->{type},
      gene_id    => $note->{gene_id},
      ensembl_id => $note->{ensembl_id},
      vega_id    => $note->{vega_id},
      ccds_id    => $note->{ccds_id},
      coord      => $note->{coord}
    );
  }
  return \@notes;
}

__PACKAGE__->meta->make_immutable;