package Test::Tools::HCOP::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'HCOP: Orthology Predictions Search');
  $self->test_tag('hcop-form')
};

my $test = Test::Tools::HCOP::Page->new(
  url => 'http://localhost:3001/tools/hcop',
  title => 'HCOP: Orthology Predictions Search | HUGO Gene Nomenclature Committee',
  app => 'hcop'
);

$test->run;

1;