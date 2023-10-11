package Test::Help::SymbolChecker::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);


override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Multi-symbol checker help');
};

my $test = Test::Help::SymbolChecker::Page->new(
  url => 'http://localhost:3001/help/multi-symbol-checker',
  title => 'Multi-symbol checker help | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;