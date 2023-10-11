package Test::Tools::HCOP::Service::HCOPSymbols;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use JSON qw( decode_json );

extends qw(
  Test::JSONService
);

has expected_results => (
  is => 'ro',
  isa => 'HashRef',
  init_arg => undef,
  builder => '_build_expected_results'
);

sub _build_expected_results {
  my $self = shift;
  return {
    'http://localhost:3001/cgi-bin/orthologs/hcop-symbols?suffix=a&q=braf&taxID=9606' => ['BRAF']
  };
}

override tests => sub {
  my $self = shift;
  super();
  unless($self->expected_empty || $self->expected_error){
    my $json = JSON->new;
    my $result = $json->decode($self->response->content);
    isa_ok $result, 'ARRAY', 'The result';
    cmp_deeply $result, $self->expected_results->{$self->url}, 'Has expected data';
  }
};
=head
Test::Tools::HCOP::Service::HCOPSymbols->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop-symbols?suffix=a&q=braf&taxID=9598',
  expected_empty => 1
)->run;
=cut

Test::Tools::HCOP::Service::HCOPSymbols->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop-symbols?&q=braf&taxID=9598',
  expected_error => 1
)->run;
=head
Test::Tools::HCOP::Service::HCOPSymbols->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop-symbols?suffix=a&taxID=9598',
  expected_error => 1
)->run;

Test::Tools::HCOP::Service::HCOPSymbols->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop-symbols?suffix=a&q=braf',
  expected_error => 1
)->run;

Test::Tools::HCOP::Service::HCOPSymbols->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop-symbols?suffix=a&q=braf&taxID=9606'
)->run;
=cut






1;