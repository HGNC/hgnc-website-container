package Test::About::Meetings::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Meetings attended by the HGNC team');
  $self->test_tag('h2', 'Future meetings');
  $self->test_tag('h2', 'Meetings & conferences attended');
  $self->test_tag('h3', '2016');
};

my $test = Test::About::Meetings::Page->new(
  url => 'http://localhost:3001/about/meetings',
  title => 'Meetings attended by the HGNC team | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;