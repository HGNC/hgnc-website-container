package Test::PageTemplate;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use Test::WWW::Mechanize;

extends qw(
  Test::HTML
);

override tests => sub {
  my $self = shift;
  super();
  $self->mech->has_tag('search-bar', '', 'Has search-bar tag');
  $self->test_img_with_src('/img/hgnc/logo/hgnc-logo-dark-bckgrnd-small.svg');
  $self->test_tag_with_class('ul', 'navbar-nav');
};

1;