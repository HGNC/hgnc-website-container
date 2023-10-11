package Test::Contact::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Contact details');
  $self->test_tag_with_class('div', 'embed-responsive');
  $self->test_tag('iframe');
};

my $test = Test::Contact::Page->new(
  url => 'http://localhost:3001/contact',
  title => 'Contact details | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;