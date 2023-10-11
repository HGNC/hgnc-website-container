package Test::About::Workshops::HGM2001::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'HGM01 Nomenclature Workshop (HGM01-NW)');
};

my $test = Test::About::Workshops::HGM2001::Page->new(
  url => 'http://localhost:3001/about/workshops/hgm01-nw-gene-nomenclature-workshop',
  title => 'HGM01 Nomenclature Workshop (HGM01-NW) | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;