package Test::About::Workshops::INW1999::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_class('h1', 'title');
  $self->test_tag('h1', '2nd International Nomenclature Workshop (INW2)');
};

my $test = Test::About::Workshops::INW1999::Page->new(
  url => 'http://localhost:3001/about/workshops/INW2',
  title => '2nd International Nomenclature Workshop (INW2) | HUGO Gene Nomenclature Committee',
  app => 'default'
);

$test->run;

1;