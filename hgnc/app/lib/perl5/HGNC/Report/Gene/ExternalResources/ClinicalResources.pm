package HGNC::Report::Gene::ExternalResources::ClinicalResources;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResource;
use HGNC::Report::Gene::ExternalResource::LsdbResource;
use namespace::autoclean;

has db_result => (
  is       => 'ro',
  isa      => 'HashRef',
  required => 1
);

has resources => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]',
);

sub _split_by_quotes {
  my $to_split = shift;
  if ($to_split) {
    my @names = $to_split =~ m/"(.+?)"/g;
    return \@names;
  }
  return undef;
}

sub _split_by_comma {
  my $to_split = shift;
  if ($to_split) {
    return [ split( m/,\s+/, $to_split ) ];
  }
  return undef;
}

sub _split_by_pipe {
  my $to_split = shift;
  if ($to_split) {
    return [ split( m/\|/, $to_split ) ];
  }
  return undef;
}

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  if ( scalar keys %this ) {
    return {%this};
  }
  return undef;
}

sub BUILD {
  my $self = shift;
  my @resources;
  if ( $self->db_result->{derived_omim} ) {
    my $values = _split_by_comma( $self->db_result->{derived_omim} );
    if ($values) {
      my @arr = map {
        HGNC::Report::Gene::ExternalResource->new(
          id     => $_,
          url    => "http://www.omim.org/entry/$_",
          source => 'OMIM',
          type   => 'OMIM'
          )
      } @$values;
      push @resources, \@arr;
    }
  }

  if ( $self->db_result->{lrg_lsdbs} ) {
    my $values = _split_by_quotes( $self->db_result->{lrg_lsdbs} );
    my ( @lsdbs, @lrgs );
    foreach my $lsdb (@$values) {
      my ( $title, $url ) = @{ _split_by_pipe($lsdb) };
      my $db_type = $title =~ m/^LRG/ ? 'LRG' : 'LSDB';
      if ( $db_type eq 'LRG' ) {
        push @lrgs, HGNC::Report::Gene::ExternalResource->new(
          id  => $title,
          url => $url,   #"http://ftp.ebi.ac.uk/pub/databases/lrgex/$title.xml",
          source => 'HGNC',
          type   => $db_type
        );
      }
      else {
        push @lsdbs,
          HGNC::Report::Gene::ExternalResource->new(
          id     => $title,
          source => 'HGNC',
          type   => $db_type,
          url    => $url
          );
      }
    }
    push( @resources, \@lrgs )  if @lrgs;
    push( @resources, \@lsdbs ) if @lsdbs;
  }

  push @resources,
    [
      HGNC::Report::Gene::ExternalResource->new(
        id => sprintf('HGNC:%d', $self->db_result->{gencc_hgnc_id}),
        url => sprintf( 'https://search.thegencc.org/genes/HGNC:%d', $self->db_result->{gencc_hgnc_id} ),
        source => 'Link only',
        type   => 'GenCC'
      )
    ]
    if $self->db_result->{gencc_hgnc_id};

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via %s', $self->db_result->{symbol} ),
      url => sprintf( 'https://vsearch.nlm.nih.gov/vivisimo/cgi-bin/query-meta?v%%3Aproject=medlineplus&query=%s',
        $self->db_result->{symbol} ),
      source => 'Link only',
      type   => 'MedlinePlus'
    )
    ]
    if $self->db_result->{symbol};

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via %s', $self->db_result->{symbol} ),
      url => sprintf( 'https://www.deciphergenomics.org/search?q=%s',
        $self->db_result->{symbol} ),
      source => 'Link only',
      type   => 'DECIPHER'
    )
    ]
    if $self->db_result->{symbol};

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => sprintf( 'Search via HGNC:%s', $self->db_result->{hgnc_id} ),
      url => sprintf( 'https://search.clinicalgenome.org/kb/genes/HGNC:%s',
        $self->db_result->{hgnc_id} ),
      source => 'Link only',
      type   => 'ClinGen'
    )
    ]
    if $self->db_result->{hgnc_id};

  if ( my $eg_id = $self->db_result->{curated_ncbi_gene}
    || $self->db_result->{derived_ncbi_gene} )
  {
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id => sprintf( 'Search via NCBI Gene ID %d',
               $self->db_result->{curated_ncbi_gene}
            || $self->db_result->{derived_ncbi_gene} ),
        url => sprintf( 'https://www.ncbi.nlm.nih.gov/gtr/genes/%s/', $eg_id ),
        source => 'Link only',
        type   => 'Genetic Testing Registry'
      )
      ];
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id => sprintf( 'Search via NCBI Gene ID %d',
               $self->db_result->{curated_ncbi_gene}
            || $self->db_result->{derived_ncbi_gene} ),
        url =>
          sprintf(
'https://www.ncbi.nlm.nih.gov/clinvar?LinkName=gene_clinvar&from_uid=%d',
          $eg_id ),
        source => 'Link only',
        type   => 'ClinVar'
      )
      ];
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id => sprintf( 'Search via NCBI Gene ID %d',
               $self->db_result->{curated_ncbi_gene}
            || $self->db_result->{derived_ncbi_gene} ),
        url =>
          sprintf(
          'https://www.ncbi.nlm.nih.gov/dbvar?LinkName=gene_dbvar&from_uid=%d',
          $eg_id ),
        source => 'Link only',
        type   => 'dbVar'
      )
      ];
  }

  my @other_ids;
  @other_ids = split m/,\s?/, $self->db_result->{other_ids}, -1
    if $self->db_result->{other_ids};

  if ( $other_ids[11] ) {
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id  => $self->db_result->{symbol},
        url => sprintf(
          'https://www.orpha.net/en/disease/gene/%s?name=%s&mode=gene',
          $self->db_result->{symbol}, $self->db_result->{symbol} ),
        source => 'Orphanet',
        type   => 'Orphanet'
      )
      ];
  }

  if ( $other_ids[10] ) {
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id  => $other_ids[10],
        url => sprintf( 'http://cancer.sanger.ac.uk/cosmic/gene/analysis?ln=%s',
          $other_ids[10] ),
        source => 'COSMIC',
        type   => 'COSMIC'
      )
      ];
  }
  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;
