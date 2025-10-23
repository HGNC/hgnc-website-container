package HGNC::Report::Gene::ExternalResources::SpecialistResources;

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
  my @other_ids;
  @other_ids = split m/,\s?/, $self->db_result->{other_ids}, -1
    if $self->db_result->{other_ids};
  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id  => $other_ids[0],
      url => sprintf( 'http://www.mirbase.org/cgi-bin/mirna_entry.pl?acc=%s',
        $other_ids[0] ),
      source => 'HGNC',
      type   => 'miRBase'
    )
    ]
    if $other_ids[0];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id  => $other_ids[1],
      url => sprintf( 'http://genome.weizmann.ac.il/horde/card/index/symbol:%s',
        $other_ids[1] ),
      source => 'HGNC',
      type   => 'HORDE'
    )
    ]
    if $other_ids[1];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => $other_ids[2],
      url =>
        sprintf(
        'http://www.hcdm.org/index.php?option=com_molecule&cdnumber=%s',
        $other_ids[2] ),
      source => 'HGNC',
      type   => 'HCDM'
    )
    ]
    if $other_ids[2];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id  => $other_ids[4],
      url => sprintf( 'http://www-snorna.biotoul.fr/plus.php?snoid=%s',
        $other_ids[4] ),
      source => 'HGNC',
      type   => 'snoRNABase'
    )
    ]
    if $other_ids[4];

  # push @resources,
  #   [
  #   HGNC::Report::Gene::ExternalResource->new(
  #     id => $other_ids[5],
  #     url =>
  #       sprintf(
  #       'http://znf.igb.uiuc.edu/human/action/exploreView?type=locus&id=%s',
  #       $other_ids[5] ),
  #     source => 'HGNC',
  #     type   => 'KZNF Gene Catalog LLNL'
  #   )
  #   ]
  #   if $other_ids[5];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => $other_ids[6],
      url =>
        sprintf( 'http://www.interfil.org/details.php?id=%s', $other_ids[6] ),
      source => 'Intermediate Filament DB',
      type   => 'Intermediate Filament DB'
    )
    ]
    if $other_ids[6];

  if ( $other_ids[7] ) {
    my $hgnc_id = undef;
    if ( my ($hgnc_id) = $other_ids[7] =~ m/HGNC:(\d+)/ ){
      push @resources,
        [
          HGNC::Report::Gene::ExternalResource->new(
            id => $hgnc_id,
            url => sprintf(
              'https://www.guidetopharmacology.org/GRAC/PharmacologySearchForward?searchAcc=%d&accTypes=hgncId&species=Human&numInts=all&order=rank&submitAcc=Search+pharmacology+data',
              $hgnc_id
            ),
            source => 'IUPHAR/BPS Guide to PHARMACOLOGY',
            type => 'IUPHAR/BPS Guide to PHARMACOLOGY'
          )
        ];
    }
#    $other_ids[7] =~ s/:/=/;
#    if ( $other_ids[7] =~ m/objectId=/ ) {
#      $other_ids[7] =~ s/objectId=//;
#      push @resources,
#        [
#          HGNC::Report::Gene::ExternalResource->new(
#            id => $other_ids[7],
#            url =>
#              sprintf(
#                'http://www.guidetopharmacology.org/GRAC/ObjectDisplayForward?objectId=%s',
#                $other_ids[7]
#            ),
#            source => 'IUPHAR/BPS Guide to PHARMACOLOGY',
#            type   => 'IUPHAR/BPS Guide to PHARMACOLOGY'
#          )
#        ];
#    }
#    elsif ( $other_ids[7] =~ m/ligandId=/ ) {
#      $other_ids[7] =~ s/ligandId=//;
#      push @resources,
#        [
#        HGNC::Report::Gene::ExternalResource->new(
#          id => $other_ids[7],
#          url =>
#            sprintf(
#'http://www.guidetopharmacology.org/GRAC/LigandDisplayForward?ligandId=%s',
#            $other_ids[7] ),
#          source => 'IUPHAR/BPS Guide to PHARMACOLOGY',
#          type   => 'IUPHAR/BPS Guide to PHARMACOLOGY'
#        )
#        ];
#    }
  }

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => $other_ids[8],
      url =>
        sprintf(
'http://www.imgt.org/IMGT_GENE-DB/GENElect?query=2+%s&species=Homo+sapiens',
        $other_ids[8] ),
      source => 'IMGT/GENE-DB',
      type   => 'IMGT/GENE-DB'
    )
    ]
    if $other_ids[8];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id  => $other_ids[9],
      url => sprintf( 'https://www.ebi.ac.uk/merops/cgi-bin/pepsum?id=%s',
        $other_ids[9] ),
      source => 'MEROPS',
      type   => 'MEROPS'
    )
    ]
    if $other_ids[9];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id     => $other_ids[12],
      url    => sprintf( 'http://tables.pseudogene.org/%s', $other_ids[12] ),
      source => 'HGNC',
      type   => 'Pseudogene.org'
    )
    ]
    if $other_ids[12];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id => $other_ids[14],
      url =>
        sprintf(
        'http://homeodb.cbi.pku.edu.cn/gene_clickable.get?og=Human&id=%s',
        $other_ids[14] ),
      source => 'HGNC',
      type   => 'HomeoDB'
    )
    ]
    if $other_ids[14];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id  => $other_ids[15],
      url => sprintf( 'http://mamit-trna.u-strasbg.fr/mutations.asp?idAA=%s',
        $other_ids[15] ),
      source => 'HGNC',
      type   => 'Mamit-tRNAdb'
    )
    ]
    if $other_ids[15];
  # Resource is not available
  # push @resources,
  #   [
  #   HGNC::Report::Gene::ExternalResource->new(
  #     id     => $other_ids[16],
  #     url    => sprintf( 'http://lncrnadb.com/%s', $other_ids[16] ),
  #     source => 'HGNC',
  #     type   => 'lncRNAdb'
  #   )
  #   ]
  #   if $other_ids[16];

  push @resources,
    [
    HGNC::Report::Gene::ExternalResource->new(
      id  => $other_ids[17],
      url => sprintf( 'http://slc.bioparadigms.org/protein?GeneName=%s',
        $other_ids[17] ),
      source => 'HGNC',
      type   => 'BioParadigms'
    )
    ]
    if $other_ids[17];

  if ( $self->db_result->{derived_lncipedia_gene} ) {
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id  => $self->db_result->{derived_lncipedia_gene},
        url => sprintf( 'http://lncipedia.org/db/gene/%s',
          $self->db_result->{derived_lncipedia_gene} ),
        source => 'LNCipedia',
        type   => 'LNCipedia'
      )
      ];
  }

  if ( $self->db_result->{derived_gtrnadb_gene} ) {
    push @resources,
      [
      HGNC::Report::Gene::ExternalResource->new(
        id => $self->db_result->{derived_gtrnadb_gene},
        url =>
          sprintf(
          'http://gtrnadb.ucsc.edu/genomes/eukaryota/Hsapi38/genes/%s.html',
          $self->db_result->{derived_gtrnadb_gene} ),
        source => 'GtRNAdb',
        type   => 'GtRNAdb'
      )
      ];
  }

  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;
