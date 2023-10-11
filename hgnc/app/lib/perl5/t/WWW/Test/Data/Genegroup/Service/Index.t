package Test::Data::Genegroup::Service::Index;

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

  unless($self->expected_empty || $self->expected_error){
    my $json = JSON->new;
    my $result = $json->decode($self->response->content);
    isa_ok $result, 'ARRAY',                 'The result';
    isa_ok $result->[0], 'HASH',             '... an element of which';
    ok exists $result->[0]{rootSymbol},      '    ... which has a rootSymbol field';
    ok $result->[0]{rootSymbol} =~ m/^\S+$/, '        ... that contains a string with no spaces';
    ok exists $result->[0]{groupID},        '    ... which has a groupID field';
    ok $result->[0]{groupID} =~ m/^\d+$/,   '        ... that contains ints';
    ok exists $result->[0]{groupName},      '    ... which has a groupName field';
    ok $result->[0]{groupName} =~ m/^.+$/,  '        ... that contains a string';
  }
};

Test::Data::Genegroup::Service::Index->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/index',
)->run;

1;