package Test::About::Guidelines::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute_value('h1', 'class', 'title');
  $self->test_tag('h1', 'HGNC Guidelines');
  $self->test_tag_with_attribute_value('div', 'id', 'toc-container');
};

my $test = Test::About::Guidelines::Page->new(
  url => 'http://localhost:3001/about/guidelines',
  title => 'HGNC Guidelines | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;