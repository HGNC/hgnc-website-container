package Test::Data::Genegroup::Service::AllGenesUnderHierarchy;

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
    isa_ok $result, 'ARRAY',                               'The result';
    isa_ok $result->[0], 'HASH',                           '... an element of which';
    ok exists $result->[0]{locusType},                     ' ... which has a locusType field';
    ok $result->[0]{locusType} =~ m/^(?:[a-z A-Z]|\s)+$/,  '     ... that is only word and space characters';
    ok exists $result->[0]{customSort},                    ' ... which has a customSort field';
    ok $result->[0]{customSort} =~ m/^.+$/,                '     ... that is a string';
    ok exists $result->[0]{synonymSymbols},                ' ... which has a synonymSymbols field';
    isa_ok $result->[0]{synonymSymbols}, 'ARRAY',          '    ... which';
    isa_ok $result->[0]{synonymSymbols}[0], 'HASH',        '        ... an element of which';
    ok exists $result->[0]{synonymSymbols}[0]{symbol},     '         ... which has a symbol field';
    ok $result->[0]{synonymSymbols}[0]{symbol} =~ m/^.+$/, '         ... that is a string';
    ok exists $result->[0]{approvedSymbol},                ' ... which has an approvedSymbol field';
    ok $result->[0]{approvedSymbol} =~ m/^.+$/,            '     ... that is a string';
    ok exists $result->[0]{hgncID},                        ' ... which has a hgncID field';
    ok $result->[0]{hgncID} =~ m/^\d+$/,                   '     ... that is an int';
    ok exists $result->[0]{approvedSymbol},                ' ... which has a approvedSymbol field';
    ok $result->[0]{approvedSymbol} =~ m/^.+$/,            '     ... that is a string';
    ok exists $result->[0]{chromosome},                    ' ... which has a chromosome field';
    ok $result->[0]{chromosome} =~ m/^.+$/,                '     ... that is a string';
    ok exists $result->[0]{groupID},                      ' ... which has a groupID field';
    ok $result->[0]{groupID} =~ m/^.+$/,                  '     ... that is an int';
    ok exists $result->[0]{highlight},                     ' ... which has a highlight field';
    isa_ok $result->[0]{highlight}, 'JSON::PP::Boolean',   '    ... which';
    ok exists $result->[0]{groupName},                    ' ... which has a groupName field';
    ok $result->[0]{groupName} =~ m/^.+$/,                '     ... that is a string';
    ok exists $result->[0]{approvedName},                  ' ... which has an approvedName field';
    ok $result->[0]{approvedName} =~ m/^.+$/,              '     ... that is a string';
  }
};

Test::Data::Genegroup::Service::AllGenesUnderHierarchy->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/all-genes-under-hierarchy?id=652',
)->run;

Test::Data::Genegroup::Service::AllGenesUnderHierarchy->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/all-genes-under-hierarchy?id=1097897899',
  expected_empty => 1
)->run;

Test::Data::Genegroup::Service::AllGenesUnderHierarchy->new(
  url => 'http://localhost:3001/cgi-bin/genegroup/all-genes-under-hierarchy',
  expected_error => 1
)->run;

1;