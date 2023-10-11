package Test::Tools::MultiSymbolChecker::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Multi-symbol checker');
  $self->test_tag_with_attribute_value('form', 'name', 'symbolCheckerForm');
};

my $test = Test::Tools::MultiSymbolChecker::Page->new(
  url => 'http://localhost:3001/tools/multi-symbol-checker',
  title => 'Multi-symbol checker | HUGO Gene Nomenclature Committee',
  app => 'symbol-checker'
);

$test->run;

1;