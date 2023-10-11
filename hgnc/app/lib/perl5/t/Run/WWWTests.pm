use lib qw(
  /var/www/genenames_jekyll/app/cpan/lib/perl5/x86_64-linux-thread-multi
  /var/www/genenames_jekyll/app/cpan/lib/perl5
  /var/www/genenames_jekyll/app/lib/perl5
  /usr/lib64/perl5/vendor_perl
);


use Test::Class::Moose::Runner;
use Test::Class::Moose::Load qw(
  /var/www/genenames_jekyll/app/lib/perl5/t/WWW
);


Test::Class::Moose::Runner->new(
  test_classes => $ENV{TEST_CLASS},
)->runtests;

1;