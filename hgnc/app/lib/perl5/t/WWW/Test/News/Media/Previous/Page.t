package Test::News::Media::Previous::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);


override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag_with_class('p', 'post-meta');
  $self->test_tag('article');
};

my $test = Test::News::Media::Previous::Page->new(
  url => 'http://localhost:3001/news/media/2013/03/27/snx27-protein-and-down-syndrome',
  title => 'snx27 protein and down syndrome | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;