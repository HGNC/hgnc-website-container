package Test::Data::Genegroup::Service::DownloadAll::JSON;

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

Test::Data::Genegroup::Service::DownloadAll::JSON->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/download-all?format=json',
  expected_number_objects => 21134,
  expected_result => {
    locusType => "gene with protein product",
    status => "Approved",
    vegaGeneID => "OTTHUMG00000031210",
    approvedSymbol => "AGPAT1",
    hgncID => "HGNC:324",
    groupID => 46,
    synonyms => [
      "LPAAT-alpha"
    ],
    chromosome => "6p21.32",
    ensemblGeneID => "ENSG00000204310",
    groupName => "1-acylglycerol-3-phosphate O-acyltransferases",
    approvedName => "1-acylglycerol-3-phosphate O-acyltransferase 1",
    ncbiGeneID => 10554
  }
)->run;


1;