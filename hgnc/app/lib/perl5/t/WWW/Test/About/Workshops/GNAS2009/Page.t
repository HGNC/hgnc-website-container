package Test::About::Workshops::GNAS2009::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Gene Nomenclature Across Species (GNAS 2009)');
};

my $test = Test::About::Workshops::GNAS2009::Page->new(
  url => 'http://localhost:3001/about/workshops/GNAS2009',
  title => 'Gene Nomenclature Across Species (GNAS 2009) | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;