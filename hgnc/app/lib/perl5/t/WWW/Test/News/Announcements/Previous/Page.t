package Test::News::Announcements::Previous::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);


override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag_with_class('p', 'post-meta');
  $self->test_tag('article');
};

my $test = Test::News::Announcements::Previous::Page->new(
  url => 'http://localhost:3001/news/announcements/2014/07/21/HCOP-v2-released/',
  title => 'New HCOP Orthology Predictions Search Tool released! | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;