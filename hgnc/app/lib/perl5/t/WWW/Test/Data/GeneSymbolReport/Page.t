package Test::GeneSymbolReport::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag('uib-tabset');
};

my $test = Test::GeneSymbolReport::Page->new(
  url => 'http://localhost:3001/data/gene-symbol-report/#!/hgnc_id/HGNC:1097',
  title => '',
  app => 'symbol-report'
);

$test->run;

1;