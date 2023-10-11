package Test::Help::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);


override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Help index');
};

my $test = Test::Help::Page->new(
  url => 'http://localhost:3001/help',
  title => 'Help index | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;