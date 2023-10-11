package Test::Data::Genegroup::Service::Connections;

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
    isa_ok $result, 'ARRAY',                    'The result';
    isa_ok $result->[0], 'ARRAY',               '... an element of which';
    isa_ok $result->[0][0], 'HASH',             '    ... an element of which';
    ok exists $result->[0][0]{link},            '        ... which has a link field';
    isa_ok $result->[0][0]{link}, 'ARRAY',      '        ... the value of which';
    ok $result->[0][0]{link}[0] =~ m/^\d+$/,    '            ... that contains ints';
    ok exists $result->[0][0]{level},           ' ... which has a level field';
    ok $result->[0][0]{level} =~ m/^[+-]?\d+$/, '     ... that is an int';
    ok exists $result->[0][0]{name},            ' ... which has a name field';
    ok $result->[0][0]{name} =~ m/^.+$/,        '     ... that is an int';
    ok exists $result->[0][0]{id},              ' ... which has a id field';
    ok $result->[0][0]{id} =~ m/^\d+$/,         '     ... that is an int';
  }
};

Test::Data::Genegroup::Service::Connections->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/connections?id=654',
)->run;

Test::Data::Genegroup::Service::Connections->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/connections?id=9369947',
  expected_empty => 1
)->run;

Test::Data::Genegroup::Service::Connections->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/connections',
  expected_error => 1
)->run;

1;