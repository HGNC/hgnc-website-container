package Test::Contact::Feedback::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute_value('h1', 'class', 'title');
  $self->test_tag('h1', 'Feedback');
  $self->test_tag_with_attribute_value('form', 'name', 'feedbackForm');
};

my $test = Test::Contact::Feedback::Page->new(
  url => 'http://localhost:3001/contact/feedback',
  title => 'Feedback | HUGO Gene Nomenclature Committee',
  app => 'feedback'
);

$test->run;

1;