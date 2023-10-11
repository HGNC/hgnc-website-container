package Test::Data::Genegroup::Service::Download::JSON;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use Carp qw(croak);
use JSON qw( decode_json);

extends qw(
  Test::JSONService
);

has expected_number_objects => (
  is => 'ro',
  isa => 'Maybe[Int]'
);


has data => (
  is => 'ro',
  isa => 'ArrayRef',
  lazy => 1,
  default => sub {
    my $self = shift;
    my $json = JSON->new;
    my $result = $json->decode( $self->response->content );
    return $result;
  }
);


has expected_result => (
  is => 'ro',
  isa => 'Maybe[HashRef]'
);

has object_count_ok => (
  is => 'ro',
  isa => 'Bool',
  lazy => 1,
  default => sub {
    my $self = shift;
    my $result = $self->data;
    return scalar @$result == $self->expected_number_objects ? 1 : 0;
  }
);

override tests => sub {
  my $self = shift;
  super();
  unless($self->expected_empty || $self->expected_error){
    croak 'Need to provide an expected_number_objects within contructor!' unless $self->expected_number_objects;
    croak 'Need to provide an expected_result within contructor!' unless $self->expected_result;
    ok $self->object_count_ok, 'Has expected number of objects in result';
    cmp_deeply $self->data->[0], $self->expected_result, 'Has expected data';
  }
};

Test::Data::Genegroup::Service::Download::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=654&format=json',
  expected_number_objects => 24,
  expected_result => {
    locusType => "gene with protein product",
    status => "Approved",
    vegaGeneID => "OTTHUMG00000059486",
    approvedSymbol => "MAP3K1",
    hgncID => "HGNC:6848",
    previousSymbols => [
      "MEKK1"
    ],
    groupID => 654,
    synonyms => [
      "MEKK",
      "MAPKKK1"
    ],
    chromosome => "5q11.2",
    ensemblGeneID => "ENSG00000095015",
    groupName => "Mitogen-activated protein kinase kinase kinases",
    ncbiGeneID => 4214,
    approvedName => "mitogen-activated protein kinase kinase kinase 1"
  }
)->run;

Test::Data::Genegroup::Service::Download::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=65473683&format=json',
  expected_empty => 1
)->run;

Test::Data::Genegroup::Service::Download::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?format=json',
  expected_error => 1
)->run;


Test::Data::Genegroup::Service::Download::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=652&type=branch&format=json',
  expected_number_objects => 60,
  expected_result => {
    locusType => "gene with protein product",
    status => "Approved",
    vegaGeneID => "OTTHUMG00000180863",
    approvedSymbol => "MAP4K1",
    hgncID => "HGNC:6863",
    groupID => 655,
    synonyms => [
      "HPK1"
    ],
    chromosome => "19q13.1-q13.4",
    ensemblGeneID => "ENSG00000104814",
    groupName => "Mitogen-activated protein kinase kinase kinase kinases",
    approvedName => "mitogen-activated protein kinase kinase kinase kinase 1",
    ncbiGeneID => 11184
  }
)->run;

Test::Data::Genegroup::Service::Download::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?id=65473683&type=branch&format=json',
  expected_empty => 1
)->run;

Test::Data::Genegroup::Service::Download::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download?type=branch&format=json',
  expected_error => 1
)->run;
1;