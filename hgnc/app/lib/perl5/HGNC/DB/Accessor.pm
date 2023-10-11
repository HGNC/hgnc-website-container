package HGNC::DB::Accessor;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use HGNC::DB::Connection;
use namespace::autoclean;

requires '_build_sql';

has db_connection => (
  isa      => 'HGNC::DB::Connection',
  is       => 'ro',
  default  => sub{HGNC::DB::Connection->new(db => 'g4public')},
);

has sql => (
  isa      => 'Str',
  is       => 'ro',
  init_arg => undef,
  lazy     => 1,
  builder => '_build_sql'
);

no Moose::Role; 

1;