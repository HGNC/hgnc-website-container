package Test::Contact::Feedback::Service;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use LWP::UserAgent;

sub tests {
  my $self = shift;

  my $ua = LWP::UserAgent->new;
  my $response = $ua->get('http://localhost:3001/cgi-bin/contact/feedback?test=1&email=kris@ebi.ac.uk&message=hello');
  ok $response->is_success, 'Should be able to submit';
  $response = $ua->get('http://localhost:3001/cgi-bin/contact/feedback?test=1&message=hello');
  ok ! $response->is_success, 'Should not be able to submit without email';
};

my $test = Test::Contact::Feedback::Service->new;
$test->tests;
done_testing();


1;