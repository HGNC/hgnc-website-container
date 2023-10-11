package Test::News::Newsletters::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Newsletter archive');
  $self->test_tag_with_attribute_value('table', 'id', 'nl-archive');
};

my $test = Test::News::Newsletters::Page->new(
  url => 'http://localhost:3001/news/newsletters',
  title => 'Newsletter archive | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;