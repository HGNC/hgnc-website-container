package Test::Tools::Search::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute('div', 'ui-view');
};

my $test = Test::Tools::Search::Page->new(
  url => 'http://localhost:3001/tools/search/#!/genes',
  title => 'Search | HUGO Gene Nomenclature Committee',
  app => 'Search'
);

$test->run;

1;