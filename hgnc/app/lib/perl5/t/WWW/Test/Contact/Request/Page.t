package Test::Contact::Request::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute_value('h1', 'class', 'title');
  $self->test_tag('h1', 'Gene symbol request');
  $self->test_tag_with_attribute_value('h2', 'class', 'panel-title');
  $self->test_tag('h2', 'Important notice');
  $self->test_tag_with_attribute_value('form', 'name', 'requestForm');
};

my $test = Test::Contact::Request::Page->new(
  url => 'http://localhost:3001/contact/request',
  title => 'Gene symbol request | HUGO Gene Nomenclature Committee',
  app => 'request-symbol'
);

$test->run;

1;