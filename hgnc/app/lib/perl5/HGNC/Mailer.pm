package HGNC::Mailer;

use Moose;
use Modern::Perl '2010';
use namespace::autoclean;
use FindBin;
use Mail::Send;
use Email::Valid;

use Cwd 'cwd';


# extends, roles, attributes, etc.
has to => (
  isa        => 'Str',
  is         => 'ro',
  required   => 1,
);

has from => (
  isa        => 'Str',
  is         => 'ro',
  required   => 1,
);

has subject => (
  isa        => 'Str',
  is         => 'ro',
  required   => 1,
);

has message => (
  isa     => 'Str',
  is      => 'ro',
  default => ''
);
 
# methods
sub send {
  my $self = shift;
  local $ENV{PATH} = '';
  my %header  = (
    Subject => $self->subject,
    To      => $self->to
  );
  my $msg     = new Mail::Send(%header);
  my $fh      = $msg->open;
  my $message = sprintf "From: %s\n\n%s", $self->from, $self->message;
  print $fh $message;
  $fh->close or die "Couldn't send message:\n".$self->message."\n\nERROR:\n$!";
  return 1;
}

__PACKAGE__->meta->make_immutable;
1;