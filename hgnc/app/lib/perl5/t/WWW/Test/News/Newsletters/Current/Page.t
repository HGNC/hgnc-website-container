package Test::News::Newsletters::Current::Page;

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

my $test = Test::News::Newsletters::Current::Page->new(
  url => 'http://localhost:3001/news/newsletters/current',
  title => 'Newsletter | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;