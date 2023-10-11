package Test::About::Workshops::VirtualGeneNomenclature2003::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Virtual Gene Nomenclature Workshop');
};

my $test = Test::About::Workshops::VirtualGeneNomenclature2003::Page->new(
  url => 'http://localhost:3001/about/workshops/virtual-gene-nomenclature-workshop',
  title => 'Virtual Gene Nomenclature Workshop | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;