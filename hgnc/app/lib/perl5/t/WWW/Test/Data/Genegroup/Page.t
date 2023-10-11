package Test::Data::Genegroup::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute('div', 'ui-view');
};

my $test = Test::Data::Genegroup::Page->new(
  url => 'http://localhost:3001/data/genegroup',
  title => 'Gene group | HUGO Gene Nomenclature Committee',
  app => 'genegroup'
);
$test->run;

1;