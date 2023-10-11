package Test::HGNC::REST::Accessor::PfamDomains;

use HGNC::REST::Accessor::PfamDomains;
use Test::Class::Moose;
use Test::LWP::UserAgent;
use JSON qw(decode_json);

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::REST::Accessor::PfamDomains' );
}



sub test_setup {
  my $self = shift;
  my $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{pfam.xfam.org/protein/}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], q({"success": true}))
  );

  $self->mock_class( HGNC::REST::Accessor::PfamDomains->new(
    up_acc => 'Q13233',
    _user_agent => $useragent
  ));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  up_acc  domains  _error _user_agent
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_domains {
  my $test = shift;
  my $expect = {success => JSON::PP::true};
  cmp_deeply decode_json($test->mock_class->domains), $expect, 'should return expected JSON';
}

sub test__errors {
  my $test = shift;

  my $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{pfam.xfam.org/protein/}, HTTP::Response->new('500', 'SERVER_ERROR', ['Content-Type' => 'application/json'], q({"success": false}))
  );
  my $server_error = HGNC::REST::Accessor::PfamDomains->new(
    up_acc => 'Q13233',
    _user_agent => $useragent
  );
  $server_error->domains;
  is $server_error->_error, '500 SERVER_ERROR', 'Server error message should be stored';
  

  $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{pfam.xfam.org/protein/}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'text/plain'], 'HELLO')
  );
  $server_error = HGNC::REST::Accessor::PfamDomains->new(
    up_acc => 'Q13233',
    _user_agent => $useragent
  );
  $server_error->domains;
  is $server_error->_error, 'No JSON found', 'Error message should be "No JSON found" if Content-type not JSON';

  $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{pfam.xfam.org/protein/}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], '{sytem => "wibble"}')
  );
  $server_error = HGNC::REST::Accessor::PfamDomains->new(
    up_acc => 'Q13233',
    _user_agent => $useragent
  );
  $server_error->domains;
  is $server_error->_error, 'No JSON found', 'Error message should be "No JSON found" if data not JSON';

}

1;