package Test::News::Media::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Gene names in the News');
};

my $test = Test::News::Media::Page->new(
  url => 'http://localhost:3001/news/media',
  title => 'Gene names in the News | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;