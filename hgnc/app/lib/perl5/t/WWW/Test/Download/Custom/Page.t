package Test::Download::Custom::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Custom downloads');
  $self->test_tag('h2', 'Select column data');
  $self->test_tag('h3', 'Curated by the HGNC');
  $self->test_tag('h2', 'Select status');
  $self->test_tag('h2', 'Select chromosomes');
  $self->test_tag('h2', 'Advanced filtering');
  $self->test_tag('h2', 'Output settings');
  $self->test_tag('h2', 'Column reference');
  $self->test_tag_with_attribute('table', 'ng-table');
};

my $test = Test::Download::Custom::Page->new(
  url => 'http://localhost:3001/download/custom',
  title => 'Custom downloads | HUGO Gene Nomenclature Committee',
  app => 'custom-downloads'
);

$test->run;

1;