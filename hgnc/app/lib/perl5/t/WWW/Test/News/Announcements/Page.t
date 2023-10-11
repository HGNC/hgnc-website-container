package Test::News::Announcements::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);


override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'HGNC announcements');
  $self->test_tag_with_attribute_value('div', 'id', 'toc-container');
};

my $test = Test::News::Announcements::Page->new(
  url => 'http://localhost:3001/news/announcements',
  title => 'HGNC announcements | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;