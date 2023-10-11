package Test::Data::Genegroup::Service::LocusTypeStats;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use JSON qw( decode_json );

extends qw(
  Test::JSONService
);

has expected_result => (
  is => 'ro',
  isa => 'Maybe[HashRef]'
);

override tests => sub {
  my $self = shift;
  super();

  unless($self->expected_empty || $self->expected_error){
    my $json = JSON->new;
    my $result = $json->decode($self->response->content);
    isa_ok $result, 'HASH', 'The result';
    cmp_deeply $result, $self->expected_result, 'Has expected data';
  }
};

Test::Data::Genegroup::Service::LocusTypeStats->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/locus-type-stats?id=654',
  expected_result => {
      locusTypes => [
        {
          count => 24,
          locusType => "gene with protein product"
        }
      ],
      total => 24
  },
)->run;

Test::Data::Genegroup::Service::LocusTypeStats->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/locus-type-stats?id=654686788',
  expected_empty => 1
)->run;

Test::Data::Genegroup::Service::LocusTypeStats->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/locus-type-stats',
  expected_error => 1
)->run;

Test::Data::Genegroup::Service::LocusTypeStats->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/locus-type-stats?id=652&recursive=true',
  expected_result => {
    locusTypes => [
      {
        count => 60,
        locusType => "gene with protein product"
      }
    ],
    total => 60
  },
)->run;

Test::Data::Genegroup::Service::LocusTypeStats->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/locus-type-stats?id=654686788&recursive=true',
  expected_empty => 1
)->run;

Test::Data::Genegroup::Service::LocusTypeStats->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/locus-type-stats?recursive=true',
  expected_error => 1
)->run;

1;