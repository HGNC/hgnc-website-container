package Test::About::Team::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;

extends qw(
  Test::PageTemplate
);

sub img_count {
  my $self = shift;
  my @imgs = $self->mech->find_all_images;
  return scalar @imgs;
}

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'HGNC Team');
  my $c = $self->img_count;
  is $c, 7, 'Should have the correct number of images';
  $self->test_tag_with_class('h3', 'panel-title');
  $self->test_tag('h3', 'Former HGNC Team Members');
};

my $test = Test::About::Team::Page->new(
  url => 'http://localhost:3001/about/team',
  title => 'HGNC Team | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;