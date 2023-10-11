package Test::Download::StatisticsAndFiles::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Statistics & download files');
  $self->test_tag_with_attribute_value('form', 'name', 'choose-chr');
  $self->test_tag_with_class('table', 'table');
  $self->test_tag('h2', 'Complete dataset download links');
  $self->test_tag('h2', 'Help & information');
};

my $test = Test::Download::StatisticsAndFiles::Page->new(
  url => 'http://localhost:3001/download/statistics-and-files',
  title => 'Statistics & download files | HUGO Gene Nomenclature Committee',
  app => 'download-files'
);

$test->run;

1;