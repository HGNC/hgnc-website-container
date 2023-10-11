package Test::HTML;

use Moose;
use Test::Most;
use Test::WWW::Mechanize;
use HTML::TokeParser;

has 'mech' => (
  is => 'ro',
  isa => 'Test::WWW::Mechanize',
  init_arg => undef,
  lazy => 1,
  default => sub {
    my $self = shift;
    my $mech = Test::WWW::Mechanize->new;
    $mech->get_ok($self->url);
    return $mech;
  }
);

has 'url' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has 'title' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has 'app' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

sub _correct_javascript {
  my $self = shift;
  my $app = lc $self->app;
  ok $self->mech->content =~ /$app-bf.js/, "Correct js found: $app-bf.js";
}

sub test_img_with_src {
  my ($self, $src) = @_;
  my $p = HTML::TokeParser->new(\($self->mech->content));
  my $found = 0;
  while (my $token = $p->get_tag('img')) {
    $found = $token->[1]{src} eq $src ? 1 : 0;
    last if $found;
  }
  ok $found, "Img has the src, '$src'";
}

sub test_tag_with_class {
  my $self = shift;
  my ($tag, $class) = @_;
  my $p = HTML::TokeParser->new(\($self->mech->content));
  my $found = 0;
  while (my $token = $p->get_tag($tag)) {
    $found = $token->[1]{class} =~ m/\b$class\b/ ? 1 : 0;
    last if $found;
  }
  ok $found, "$tag has the class, '$class'";
}

sub test_tag_with_attribute {
  my $self = shift;
  my ($tag, $attrib) = @_;
  my $p = HTML::TokeParser->new(\($self->mech->content));
  my $found = 0;
  while (my $token = $p->get_tag($tag)) {
    $found = $token->[1]{$attrib} || 0;
    last if $found;
  }
  ok $found, "Has the tag '$tag' with the attribute '$attrib'";
}

sub test_tag_with_attribute_value {
  my $self = shift;
  my ($tag, $attrib, $attrib_val) = @_;
  my $p = HTML::TokeParser->new(\($self->mech->content));
  my $found = 0;
  while (my $token = $p->get_tag($tag)) {
    next unless exists $token->[1]{$attrib};
    $found = $token->[1]{$attrib} eq $attrib_val ? 1 : 0;
    last if $found;
  }
  ok $found, "Has the tag '$tag' with the attribute '$attrib' and the value '$attrib_val'";
}

sub test_tag {
  my ($self, $tag, $text) = @_;
  $text ||= '';

  my $message = sprintf q(Has '%s' tag), $tag;
  $message .= sprintf q( with the text '%s'), $text if $text;
  $self->mech->has_tag($tag, $text, $message);
}

sub tests {
  my $self = shift;
  my $mech = $self->mech;
  is $mech->status, 200, 'Status returned is 200';
  $mech->title_is($self->title);
  $mech->has_tag('header', '', 'Has header tag');
  $mech->has_tag('hgnc-footer', '','Has hgnc-footer tag');
  $self->test_tag_with_attribute_value('link', 'href', '/css/'.lc($self->app).'-bf.css');
  $self->_correct_javascript;
}

sub run {
  my $self = shift;
  $self->tests;
  done_testing();
}

1;