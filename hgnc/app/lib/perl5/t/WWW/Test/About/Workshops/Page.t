package Test::About::Workshops::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;

extends qw(
  Test::PageTemplate
);

sub links_count {
  my $self = shift;
  my @links = $self->mech->find_all_links(url_regex => qr/\/about\/workshops\//);
  return scalar @links;
}

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', 'HGNC workshops');
  is $self->links_count, 8, 'Should have the correct number of links';
};

my $test = Test::About::Workshops::Page->new(
  url => 'http://localhost:3001/about/workshops',
  title => 'HGNC workshops | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;