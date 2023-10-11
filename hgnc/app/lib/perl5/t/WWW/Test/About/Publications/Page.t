package Test::About::Publications::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'HGNC publications');
  $self->test_tag_with_attribute_value('a', 'id', 'recent');
  $self->test_tag_with_attribute_value('a', 'id', '2015');
};

my $test = Test::About::Publications::Page->new(
  url => 'http://localhost:3001/about/publications',
  title => 'HGNC publications | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;