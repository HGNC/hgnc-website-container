package Test::News::Newsletters::Previous::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag('h1', 'HGNC Newsletter Spring/Summer 2016');
};

my $test = Test::News::Newsletters::Previous::Page->new(
  url => 'http://localhost:3001/news/newsletters/2016/06/13/HGNC-Newsletter-Spring-Summer-2016',
  title => 'HGNC Newsletter Spring/Summer 2016 | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;