package Test::About::Workshops::ASHG2000::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'ASHG Nomenclature Workshop (ASHG-NW)');
};

my $test = Test::About::Workshops::ASHG2000::Page->new(
  url => 'http://localhost:3001/about/workshops/ashg-nw-gene-nomenclature-workshop',
  title => 'ASHG Nomenclature Workshop (ASHG-NW) | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;