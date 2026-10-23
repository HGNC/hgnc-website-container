package HGNC::REST::Accessor::Solr;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use LWP::UserAgent;
use JSON::Tiny qw(decode_json);
use namespace::autoclean;

requires '_build_url', '_build_solr_url';

has _user_agent => (
  isa => 'LWP::UserAgent',
  is => 'ro',
  lazy => 1,
  default  => sub{
    my $ua = LWP::UserAgent->new;
    return $ua;
  },
);

has documents => (
  isa => 'Maybe[ArrayRef]',
  is  => 'rw',
);

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
);

has filters => (
  isa => 'Maybe[ArrayRef[Str]]',
  is  => 'rw'
);

has start => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  required => 1,
);

has rows => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  required => 1,
);

has num_found => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_num_found'
);

has page => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_page'
);

has previous_page => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_previous_page'
);

has max_score => (
  isa => 'Maybe[Num]',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_max_score'
);

has total_pages => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_total_pages'
);

has start_row => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_start_row'
);

has rows_in_page => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_rows_in_page'
);

has url => (
  isa     => 'Str',
  is      => 'rw',
  lazy    => 1,
  builder => '_build_url',
);

has solr_url => (
  isa     => 'Str',
  is      => 'rw',
  lazy    => 1,
  builder => '_build_solr_url'
);

has solr_result => (
  isa     => 'Maybe[HashRef]',
  is      => 'ro',
  lazy    => 1,
  init_arg => undef,
  builder => '_build_solr_result'
);

has method_list => (
  isa     => 'ArrayRef',
  is      => 'ro',
  lazy    => 1,
  init_arg => undef,
  builder => '_build_method_list'
);

with 'HGNC::Servable';

sub TO_JSON {
  my $self = shift;
  for my $att ( @{$self->method_list} ) {
    $self->$att;
  }
  my %this = %{ $self };
  delete $this{server_config};
  delete $this{solr_result};
  delete $this{_user_agent};
  return { %this };
}

sub _build_method_list {
  my $self = shift;
  my $class = ref $self;
  my $meta = $class->meta;
  my @attrs;
  for my $att ( $meta->get_all_attributes ) {
    next if $att->name eq '_user_agent';
    next if $att->name eq 'server_config';
    next if $att->name eq 'solr_result';
    push @attrs, $att->name;
  }
  return \@attrs;
}

sub _expand_text_query {
  my ($query, $key) = @_;
  $query = lc $query;
  $query =~ s/%22/"/g;
  my @qs;
  my $qr = qr/\b${key}:\s*(".+?")/;
  if (my @vals = $query =~ m/$qr/g){
      #type 1
      push @qs, @vals;
  }

  $qr = qr/\b${key}:\s*((?:[^"]).+?)(?:\s|\)|$)/;
  if (my @vals = $query =~ m/$qr/g){
      #type 2
      push @qs, @vals;
  }

  foreach my $val (@qs){
    my $key_string = sprintf '%s_string', $key;
    $query =~ s/\b${key}:${val}/($key:$val OR $key_string:$val)/g;
  }
  
  return $query;
}

sub _expand_keyword_query {
  my ($query) = @_;
  $query = lc $query;
  if($query !~ m/[*?~]/){
    $query = sprintf '%s OR "%s"', $query, $query;
  }
  return $query;
}

sub _build_num_found {
  my $self = shift;
  return $self->solr_result->{response}->{numFound};
}

sub _build_page {
  my $self = shift;
  my $page = 1 + int($self->start / $self->rows);
  return $page;
}

sub _build_previous_page {
  my $self = shift;
  my $page = int($self->start / $self->rows);
  return $page;
}

sub _build_max_score {
  my $self = shift;
  return $self->solr_result->{response}->{maxScore};
}

sub _build_total_pages {
  my $self = shift;
  my $total = roundup($self->solr_result->{response}->{numFound} / $self->rows);
  return $total;
}

sub _build_start_row {
  my $self = shift;
  my $page = 1 + int($self->start / $self->rows);
  my $start = ($page * $self->rows) - $self->rows + 1;
  return $start;
}

sub _build_rows_in_page {
  my $self = shift;
  my $prev_page = int($self->start / $self->rows);
  my $rows = ($self->rows * $prev_page) + scalar(@{$self->solr_result->{response}->{docs}});
  return $rows;
}

sub _build_solr_result {
  my $self = shift;
  my $url = $self->solr_url;
  $url =~ s/[ ]/%20/g;
  my $response = $self->_user_agent->get($url);
  
  my $result;
  if ($response->is_success) {
    eval{
      my $solr =  $response->content;
      # strip to pure ASCII before decode_json: JSON::Tiny dies
      # "Input is not UTF-8 encoded" on invalid UTF-8 - the eval block
      # catches that die ($@ handler re-dies it with response context).
      # Residual: every non-ASCII byte is deleted, not transcoded -
      # corrupting-by-design for non-ASCII Solr content.
      $solr =~ tr/[\x01-\x7f]//cd;
      $result = decode_json $solr;
    };
    if($@){
      my $error = sprintf "ERROR variable = %s\n----------\nResponse line = %s\n----------\nCould not get %s", $@, $response->status_line, $url;
      die $error;
    }
  }
  if($result){
    return $result;
  }
  die sprintf "Response line = %s\n----------\nCould not get %s", $response->status_line, $url;
}

sub roundup {
  my ($n) = @_;
  return(($n == int($n)) ? $n : int($n + 1))
}

no Moose::Role; 

1;
