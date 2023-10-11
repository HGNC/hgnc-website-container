package Test::About::SpecialistAdvisors::Service;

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
  isa_ok $result, 'ARRAY', 'The advisor result';
  ok scalar @$result, 'Array should contain advisor hashs';
  ok exists $result->[0]{advisors}, 'Advisor hash should have the field advisors';
  ok exists $result->[0]{advisors}[0]{url}, 'Advisors array should contain hashes that have a key of url';
  ok exists $result->[0]{advisors}[0]{name}, 'Advisors array should contain hashes that have a key of name';
  ok exists $result->[0]{advisors}[0]{address}, 'Advisors array should contain hashes that have a key of address';
  ok exists $result->[0]{groupID}, 'Advisor hash should have the field groupID';
  ok exists $result->[0]{groupAbbrev}, 'Advisor hash should have the field groupAbbrev';
  ok exists $result->[0]{groupName}, 'Advisor hash should have the field groupName';
};

my $test = Test::About::SpecialistAdvisors::Service->new(
  url => 'http://localhost:3001/cgi-bin/advisor/index',
);

$test->run;

1;