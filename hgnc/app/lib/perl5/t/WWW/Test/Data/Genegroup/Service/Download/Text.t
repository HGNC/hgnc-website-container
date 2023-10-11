package Test::Data::Genegroup::Service::Download::Text;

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

Test::Data::Genegroup::Service::Download::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=654',
  num_columns => 13,
  num_rows => 25,
  separator => '\t',
  expected_data => [
    'HGNC:6848',
    'MAP3K1',
    'mitogen-activated protein kinase kinase kinase 1',
    'Approved',
    'gene with protein product',
    'MEKK1',
    'MEKK, MAPKKK1',
    '5q11.2',
    '4214',
    'ENSG00000095015',
    'OTTHUMG00000059486',
    '654',
    'Mitogen-activated protein kinase kinase kinases'
  ]
)->run;

Test::Data::Genegroup::Service::Download::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=65473683',
  num_columns => 13,
  num_rows => 25,
  expected_empty => 1,
  separator => '\t'
)->run;

Test::Data::Genegroup::Service::Download::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download',
  expected_error => 1,
  separator => '\t',
  num_columns => 13,
  num_rows => 25,
)->run;


Test::Data::Genegroup::Service::Download::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=652&type=branch',
  num_columns => 13,
  num_rows => 61,
  separator => '\t',
  expected_data => [
    'HGNC:6863',
    'MAP4K1',
    'mitogen-activated protein kinase kinase kinase kinase 1',
    'Approved',
    'gene with protein product',
    '',
    'HPK1',
    '19q13.1-q13.4',
    '11184',
    'ENSG00000104814',
    'OTTHUMG00000180863',
    '655',
    'Mitogen-activated protein kinase kinase kinase kinases'
  ]
)->run;

Test::Data::Genegroup::Service::Download::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=65473683&type=branch',
  num_columns => 13,
  num_rows => 25,
  expected_empty => 1,
  separator => '\t'
)->run;

Test::Data::Genegroup::Service::Download::Text->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?type=branch',
  expected_error => 1,
  separator => '\t',
  num_columns => 13,
  num_rows => 25,
)->run;

1;