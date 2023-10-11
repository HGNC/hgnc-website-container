package Test::CSVService;

use Moose;
use Test::Most qw(no_plan);
use LWP::UserAgent;
use namespace::autoclean;

has '_user_agent' => (
  isa => 'LWP::UserAgent',
  is => 'ro',
  lazy => 1,
  default  => sub {
    my $ua = LWP::UserAgent->new;
    return $ua;
  },
);

has 'response' => (
  isa => 'HTTP::Response',
  is => 'ro',
  lazy => 1,
  default => sub {
    my $self = shift;
    return $self->_user_agent->get($self->url);
  }
);

has 'data' => (
  isa => 'Maybe[ArrayRef]',
  is => 'ro',
  lazy => 1,
  default => sub {
    my $self = shift;
    my $raw = $self->response->content;
    chomp $raw;
    my @cols;
    my $sep = $self->separator;
    push @cols, map {[split m/$sep/, $_, -1]} split m/\n/, $raw, -1;
    scalar @cols ? return \@cols : return undef;
  }
);

has 'url' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has 'expected_empty' => (
  is => 'ro',
  isa => 'Bool',
  default => 0
);

has 'expected_error' => (
  is => 'ro',
  isa => 'Bool',
  default => 0
);

has 'num_columns' => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has 'num_rows' => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has 'separator' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has 'has_header_line' => (
  is => 'ro',
  isa => 'Bool',
  default => 1
);

has 'col_count_ok' => (
  is => 'ro',
  isa => 'Bool',
  lazy => 1,
  default => sub {
    my $self = shift;
    my $col_count_ok = 1;  
    foreach my $row (@{$self->data}){
      if (scalar @$row != $self->num_columns){
        $col_count_ok = 0;
        last;
      }
    }
    return $col_count_ok;
  }
);

has 'row_count_ok' => (
  is => 'ro',
  isa => 'Bool',
  lazy => 1,
  default => sub {
    my $self = shift;
    my $row_count_ok = scalar @{$self->data} == $self->num_rows ? 1 : 0;
    return $row_count_ok;
  }
);

sub tests {
  my $self = shift;
  my $response = $self->response;
  if ($response->code == 200){
    ok $response->is_success, "Returns code 200";
    ok $response->header( 'Content-Type' ) =~ m/text\/plain/, 'Should return text/plain content type';
    if($self->has_header_line){
      ok scalar @{$self->data} > 1, 'Has results';
    }
    else {
      ok scalar @{$self->data} > 0, 'Has results';
    }
    ok $self->col_count_ok, '... with correct number of columns';
    ok $self->row_count_ok, '... with correct number of rows';
  }
  elsif ($response->code == 204) {
    ok $response->is_success, "Returns code 204";
    ok $response->header( 'Content-Type' ) =~ m/text\/plain/, 'Should return plain text content type';
  }
  elsif ($response->code == 400) {
    is $response->code, 400, "Returns code 400";
    ok $response->header( 'Content-Type' ) =~ m/text\/html/, 'Should return html content type';
  }
  else {
    my $code = $response->code;
    ok 0, "Unexpected response code: ".$response->code;
  }
}

sub run {
  my $self = shift;
  $self->tests;
}

1;