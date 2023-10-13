package VGNC::DB::Accessor;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use VGNC::DB::Connection;
use namespace::autoclean;


has db_connection => (
  isa      => 'VGNC::DB::Connection',
  is       => 'ro',
  default  => sub{VGNC::DB::Connection->new(db => 'vgnc_public')},
);

no Moose::Role; 

1;