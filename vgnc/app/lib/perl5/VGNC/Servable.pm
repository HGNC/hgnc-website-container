package VGNC::Servable;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use VGNC::Servable::Config;
use POSIX qw(uname);

has server_config => (
  isa => 'HashRef',
  is  => 'ro',
  lazy => 1,
  default => sub{
    my ($os, $host, $kernel, $date, $arch) = uname();
    my $config = $VGNC::Servable::Config;
    return $config; 
  }
);

no Moose::Role; 

1;
