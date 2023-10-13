package HGNC::DB::Accessor::Vdoc::NcbiSeqs;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::Report::Vdoc::NcbiSeq;
use namespace::autoclean;

has report => (
  is => 'ro',
  isa => 'Maybe[ArrayRef[HGNC::Report::Vdoc::NcbiSeq]]',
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
    SELECT gd_hgnc_id as hgnc_id,
          gd_app_sym as symbol,
          gd_locus_type as type,
          gd_pub_hseq_id as hseq_id,
          gd_pub_hseq_seq as hseq_seq,
          COALESCE(gd_vega_ids, '') as vega_id,
          COALESCE(gd_pub_ensembl_id, '') as ensembl_id
    FROM pub_hgnc
    WHERE gd_pub_hseq_seq IS NOT NULL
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
    push @notes, HGNC::Report::Vdoc::NcbiSeq->new(
      hgnc_id    => $note->{hgnc_id},
      symbol     => $note->{symbol},
      type       => $note->{type},
      hseq_id    => $note->{hseq_id},
      hseq_seq   => $note->{hseq_seq},
      vega_id    => $note->{vega_id},
      ensembl_id => $note->{ensembl_id}
    );
  }
  return \@notes;
}

__PACKAGE__->meta->make_immutable;