package Test::About::SAB::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'Scientific Advisory Board');
  $self->test_tag('h2', 'HGNC SAB (2016)');
  $self->test_tag('h2', 'Past Members');
  
};

my $test = Test::About::SAB::Page->new(
  url => 'http://localhost:3001/about/sab',
  title => 'Scientific Advisory Board | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;