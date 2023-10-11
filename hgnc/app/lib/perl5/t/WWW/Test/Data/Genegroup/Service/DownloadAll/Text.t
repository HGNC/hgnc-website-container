package Test::Data::Genegroup::Service::DownloadAll::Text;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use Carp qw{croak};

extends qw(
  Test::CSVService
);

has expected_data => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

override tests => sub {
  my $self = shift;
  super();

  unless($self->expected_empty || $self->expected_error){
    cmp_deeply $self->data->[0], [
      'HGNC ID',
      'Approved symbol',
      'Approved name',
      'Status',
      'Locus type',
      'Previous symbols',
      'Synonyms',
      'Chromosome',
      'NCBI Gene ID',
      'Ensembl gene ID',
      'Vega gene ID',
      'Group ID',
      'Group name'
    ], 'Has correct column headers';
    if($self->expected_data){
      cmp_deeply $self->data->[1], $self->expected_data, 'Has expected data';
    }
    else {
      croak 'You have to provide expected data if you are expecting data!';
    }
  }
};

Test::Data::Genegroup::Service::DownloadAll::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download-all',
  num_columns => 13,
  num_rows => 21135,
  separator => '\t',
  expected_data => [
    'HGNC:324',
    'AGPAT1',
    '1-acylglycerol-3-phosphate O-acyltransferase 1',
    'Approved',
    'gene with protein product',
    '',
    'LPAAT-alpha',
    '6p21.32',
    '10554',
    'ENSG00000204310',
    'OTTHUMG00000031210',
    '46',
    '1-acylglycerol-3-phosphate O-acyltransferases'
  ]
)->run;

1;