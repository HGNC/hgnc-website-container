package Test::About::SpecialistAdvisors::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute_value('h1', 'class', 'title');
  $self->test_tag('h1', 'HGNC specialist advisors');
  $self->test_tag_with_attribute_value('div', 'class', 'panel-heading');
  $self->test_tag('div', 'Gene group specialist advisors');
  $self->test_tag_with_attribute('table', 'ng-table');
};

my $test = Test::About::SpecialistAdvisors::Page->new(
  url => 'http://localhost:3001/about/specialist-advisors/',
  title => 'HGNC Specialist Advisors | HUGO Gene Nomenclature Committee',
  app => 'specialist-advisors'
);

$test->run;

1;