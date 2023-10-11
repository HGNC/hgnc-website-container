package Test::Help::Request::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);


override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Request symbol help');
  $self->test_tag_with_attribute_value('div', 'id', 'toc-container');
};

my $test = Test::Help::Request::Page->new(
  url => 'http://localhost:3001/help/request-symbol',
  title => 'Request symbol help | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;