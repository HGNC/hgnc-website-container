package Test::Data::GeneSymbolReport::Service;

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
    isa_ok $result, 'HASH', 'The report';
    ok exists $result->{ambiguous}, 'Has a ambiguous field';
    ok exists $result->{locus_group}, 'Has a locus_group field';
    ok exists $result->{status}, 'Has a status field';
    ok exists $result->{locus_type}, 'Has a locus_type field';
    ok exists $result->{date_approved}, 'Has a date_approved field';
    ok exists $result->{date_name_changed}, 'Has a date_name_changed field';
    ok exists $result->{date_modified}, 'Has a date_modified field';
    ok exists $result->{hgnc_id}, 'Has a hgnc_id field';
    ok exists $result->{placeholder}, 'Has a placeholder field';
    ok exists $result->{symbol}, 'Has a symbol field';
    ok exists $result->{name}, 'Has a name field';
    ok exists $result->{hcop_symbol}, 'Has a hcop_symbol field';
    ok exists $result->{chromosome_location}, 'Has a chromosome_location field';

    ok exists $result->{external_resources}, 'Has a external_resources field';
    isa_ok $result->{external_resources}, 'HASH', "... which";

    ok exists $result->{external_resources}{proteins}, "'... and has a proteins field'";
    isa_ok $result->{external_resources}{proteins}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{proteins}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{proteins}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{proteins}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{proteins}[0][0]{url}, "'\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{proteins}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{proteins}[0][0]{id}, "'\t\t\t... and has a id field'";
    ok exists $result->{external_resources}{proteins}[0][0]{links}, "'\t\t\t... and has a links field'";
    isa_ok $result->{external_resources}{proteins}[0][0]{links}, 'ARRAY', "\t\t\t\t... value of which";
    isa_ok $result->{external_resources}{proteins}[0][0]{links}[0], 'HASH', "\t\t\t\t\t... an element of which";
    ok exists $result->{external_resources}{proteins}[0][0]{links}[0]{url}, "'\t\t\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{proteins}[0][0]{links}[0]{type}, "'\t\t\t\t\t... and has a type field'";

    ok exists $result->{external_resources}{genes}, "'... and has a genes field'";
    isa_ok $result->{external_resources}{genes}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{genes}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{genes}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{genes}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{genes}[0][0]{url}, "'\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{genes}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{genes}[0][0]{id}, "'\t\t\t... and has a id field'";
    ok exists $result->{external_resources}{genes}[0][0]{links}, "'\t\t\t... and has a links field'";
    isa_ok $result->{external_resources}{genes}[0][0]{links}, 'ARRAY', "\t\t\t\t... value of which";
    isa_ok $result->{external_resources}{genes}[0][0]{links}[0], 'HASH', "\t\t\t\t\t... an element of which";
    ok exists $result->{external_resources}{genes}[0][0]{links}[0]{url}, "'\t\t\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{genes}[0][0]{links}[0]{type}, "'\t\t\t\t\t... and has a type field'";
    
    ok exists $result->{external_resources}{others}, "'... and has a others field'";
    isa_ok $result->{external_resources}{others}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{others}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{others}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{others}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{others}[0][0]{url}, "'\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{others}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{others}[0][0]{id}, "'\t\t\t... and has a id field'";
    
    ok exists $result->{external_resources}{nucleotides}, "'... and has a nucleotides field'";
    isa_ok $result->{external_resources}{nucleotides}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{nucleotides}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{nucleotides}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{nucleotides}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{nucleotides}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{nucleotides}[0][0]{id}, "'\t\t\t... and has a id field'";
    ok exists $result->{external_resources}{nucleotides}[0][0]{links}, "'\t\t\t... and has a links field'";
    isa_ok $result->{external_resources}{nucleotides}[0][0]{links}, 'ARRAY', "\t\t\t\t... value of which";
    isa_ok $result->{external_resources}{nucleotides}[0][0]{links}[0], 'HASH', "\t\t\t\t\t... an element of which";
    ok exists $result->{external_resources}{nucleotides}[0][0]{links}[0]{url}, "'\t\t\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{nucleotides}[0][0]{links}[0]{type}, "'\t\t\t\t\t... and has a type field'";
    
    ok exists $result->{external_resources}{specialists}, "'... and has a specialists field'";
    isa_ok $result->{external_resources}{specialists}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{specialists}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{specialists}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{specialists}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{specialists}[0][0]{url}, "'\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{specialists}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{specialists}[0][0]{id}, "'\t\t\t... and has a id field'";
    
    ok exists $result->{external_resources}{homologs}, "'... and has a homologs field'";
    isa_ok $result->{external_resources}{homologs}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{homologs}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{homologs}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{homologs}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{homologs}[0][0]{url}, "'\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{homologs}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{homologs}[0][0]{id}, "'\t\t\t... and has a id field'";
    ok exists $result->{external_resources}{homologs}[0][0]{symbol}, "'\t\t\t... and has a symbol field'";
    ok exists $result->{external_resources}{homologs}[0][0]{species}, "'\t\t\t... and has a species field'";
    
    ok exists $result->{external_resources}{references}, "'... and has a references field'";
    isa_ok $result->{external_resources}{references}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{references}[0], 'HASH', "\t\t... an element of which";
    ok exists $result->{external_resources}{references}[0]{source}, "'\t\t... and has a source field'";
    ok exists $result->{external_resources}{references}[0]{type}, "'\t\t... and has a type field'";
    ok exists $result->{external_resources}{references}[0]{id}, "'\t\t... and has an id field'";

    ok exists $result->{external_resources}{clinical}, "'... and has a clinical field'";
    isa_ok $result->{external_resources}{clinical}, 'ARRAY', "\t... value of which";
    isa_ok $result->{external_resources}{clinical}[0], 'ARRAY', "\t\t... an element of which";
    isa_ok $result->{external_resources}{clinical}[0][0], 'HASH', "\t\t\t... an element of which";
    ok exists $result->{external_resources}{clinical}[0][0]{source}, "'\t\t\t... and has a source field'";
    ok exists $result->{external_resources}{clinical}[0][0]{url}, "'\t\t\t... and has a url field'";
    ok exists $result->{external_resources}{clinical}[0][0]{type}, "'\t\t\t... and has a type field'";
    ok exists $result->{external_resources}{clinical}[0][0]{id}, "'\t\t\t... and has a id field'";

    ok exists $result->{alias_symbols}, 'Has a alias_symbols field';
    isa_ok $result->{alias_symbols}, 'ARRAY', "... which";
    
    ok exists $result->{prev_names}, 'Has a prev_names field';
    isa_ok $result->{prev_names}, 'ARRAY', "... which";
    
    ok exists $result->{groups}, 'Has a groups field';
    isa_ok $result->{groups}, 'ARRAY', "... which";
    isa_ok $result->{groups}[0], 'HASH', "\t... an element of which";
    ok exists $result->{groups}[0]{name}, "'\t... and has a name field'";
    ok exists $result->{groups}[0]{id}, "'\t... and has an id field'";
  }
};

Test::Data::GeneSymbolReport::Service->new(
  url => 'http://localhost:3001/cgi-bin/gene/symbol-report?id=1097',
)->run;

Test::Data::GeneSymbolReport::Service->new(
  url => 'http://localhost:3001/cgi-bin/gene/symbol-report?id=1097897899',
  expected_empty => 1
)->run;

Test::Data::GeneSymbolReport::Service->new(
  url => 'http://localhost:3001/cgi-bin/gene/symbol-report',
  expected_error => 1
)->run;
1;