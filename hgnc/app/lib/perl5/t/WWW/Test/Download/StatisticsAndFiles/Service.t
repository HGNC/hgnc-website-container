package Test::Dowload::StatisticsAndFiles::Service;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use JSON qw( decode_json );

extends qw(
  Test::JSONService
);

override tests => sub {
  my $self = shift;
  super();
  my $json = JSON->new;
  my $result = $json->decode($self->response->content);
  isa_ok $result, 'HASH', 'The advisor result';
  ok exists $result->{date}, 'Has a date field';
  ok exists $result->{total}, 'Has a total field';
  ok exists $result->{groups}, 'Has a group field';
  isa_ok $result->{groups}, 'ARRAY', 'Groups value';
  if ($self->expected_empty){
    ok ! scalar @{$result->{groups}}, q{Shouldn't have any results};
  }
  else {
    ok exists $result->{groups}[0]{types}, 'Group has a types field';
    ok exists $result->{groups}[0]{group}, 'Group has a group field';
    ok exists $result->{groups}[0]{count}, 'Group has a count field';
    isa_ok $result->{groups}[0]{types}, 'ARRAY', 'Types value';
    ok exists $result->{groups}[0]{types}[0]{count}, 'Types has a count field';
    ok exists $result->{groups}[0]{types}[0]{type}, 'Types has a type field';
  }
};

Test::Dowload::StatisticsAndFiles::Service->new(
  url => 'http://localhost:3001/cgi-bin/statistics/symbol-reports-by-chromosome',
)->run;

Test::Dowload::StatisticsAndFiles::Service->new(
  url => 'http://localhost:3001/cgi-bin/statistics/symbol-reports-by-chromosome?chr=99',
  expected_empty => 1
)->run;

1;