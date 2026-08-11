package HGNC::Report::Gene::ExternalResources::NucleotideResources;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResource;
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

  my (@mane, @mane_ref, @mane_ens);
  if (my $values = _split_by_pipe($self->db_result->{'mane_refseq'})) {
    @mane_ref = map {
      HGNC::Report::Gene::ExternalResource->new(
        id     => $_,
        source => 'NCBI',
        type   => 'MANE Select',
        url => "https://www.ncbi.nlm.nih.gov/nuccore/$_"
      )
    } @$values;
    push @mane, @mane_ref;
  }

  if (my $values = _split_by_pipe($self->db_result->{'mane_ensembl'})) {
    @mane_ens = map {
      my $id = $_;
      my ($acc, $ver) = split /\./, $id;

      HGNC::Report::Gene::ExternalResource->new(
        id     => $id,
        source => 'NCBI',
        type   => 'MANE Select',
        url => "https://www.ensembl.org/feature-explorer/GCA_000001405.29/transcript:$acc"
      )
    } @$values;
    push @mane, @mane_ens;
  }

  push @resources, \@mane if @mane;

  if ( my $values = _split_by_comma( $self->db_result->{"curated_insdc"} ) ) {
    my @arr = map {
      HGNC::Report::Gene::ExternalResource->new(
        id     => $_,
        source => 'HGNC',
        type   => 'INSDC',
        links  => [
          {
            type => 'ENA',
            url  => sprintf( 'https://www.ebi.ac.uk/ena/data/view/%s', $_ ),
          },
          {
            type => 'GenBank',
            url  => sprintf( 'https://www.ncbi.nlm.nih.gov/nuccore/%s', $_ ),
          },
          {
            type => 'DDBJ',
            url =>
              sprintf(
              'http://getentry.ddbj.nig.ac.jp/search/get_entry?accnumber=%s',
              $_ ),
          }
        ]
        )
    } @$values;

    #$self->{insdc} = \@arr;
    push @resources, \@arr;
  }

  if ( my $values = _split_by_comma( $self->db_result->{"curated_refseq"} ) ) {
    my @arr = map {
      HGNC::Report::Gene::ExternalResource->new(
        id     => $_,
        url    => "https://www.ncbi.nlm.nih.gov/nuccore?term=$_",
        source => 'HGNC',
        type   => 'RefSeq',
        links  => [
          {
            type => 'NCBI sequence viewer',
            url =>
              sprintf( 'https://www.ncbi.nlm.nih.gov/projects/sviewer/?id=%s',
              $_ ),
          }
        ]
        )
    } @$values;

    #$self->{refseq} = \@arr;
    push @resources, \@arr;
  }
  elsif ( $values = _split_by_comma( $self->db_result->{"derived_refseq"} ) ) {
    my @arr = map {
      HGNC::Report::Gene::ExternalResource->new(
        id     => $_,
        url    => "https://www.ncbi.nlm.nih.gov/nuccore?term=$_",
        source => 'NCBI',
        type   => 'RefSeq',
        links  => [
          {
            type => 'NCBI sequence viewer',
            url =>
              sprintf( 'https://www.ncbi.nlm.nih.gov/projects/sviewer/?id=%s',
              $_ ),
          }
        ]
        )
    } @$values;

    #$self->{refseq} = \@arr;
    push @resources, \@arr;
  }

  if ( my $values = _split_by_comma( $self->db_result->{"curated_ccds"} ) ) {
    my @arr = map {
      HGNC::Report::Gene::ExternalResource->new(
        id => $_,
        url =>
"https://www.ncbi.nlm.nih.gov/projects/CCDS/CcdsBrowse.cgi?REQUEST=ALLFIELDS&DATA=$_",
        source => 'HGNC',
        type   => 'CCDS'
        )
    } @$values;

    #$self->{ccds} = \@arr;
    push @resources, \@arr;
  }

  if ( my $values =
    _split_by_comma( $self->db_result->{"derived_rna_central_id"} ) )
  {
    my @arr = map {
      HGNC::Report::Gene::ExternalResource->new(
        id     => $_,
        url    => "http://rnacentral.org/rna/$_/9606",
        source => 'RNAcentral',
        type   => 'RNAcentral'
        )
    } @$values;

    #$self->{ccds} = \@arr;
    push @resources, \@arr;
  }

  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;
