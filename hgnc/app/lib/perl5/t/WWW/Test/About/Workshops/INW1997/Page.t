package Test::About::Workshops::INW1997::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'International Nomenclature Workshop (INW)');
};

my $test = Test::About::Workshops::INW1997::Page->new(
  url => 'http://localhost:3001/about/workshops/INW',
  title => 'International Nomenclature Workshop (INW) | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;