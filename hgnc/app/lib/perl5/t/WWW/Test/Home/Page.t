package Test::Home::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::HTML
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag('search-bar');
  $self->test_img_with_src('/img/hgnc/logo/hgnc-logo-dark-bckgrnd-large.svg');
  $self->test_tag_with_class('div', 'jumbotron');
  $self->test_tag_with_class('nav', 'navbar');
};

my $test = Test::Home::Page->new(
  url => 'http://localhost:3001',
  title => 'Home | HUGO Gene Nomenclature Committee',
  app => 'Home'
);
$test->run;

1;