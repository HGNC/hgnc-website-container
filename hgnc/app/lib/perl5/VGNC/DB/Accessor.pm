package VGNC::DB::Accessor;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use HGNC::DB::Connection;
use namespace::autoclean;

requires '_build_vgnc_sql';

has vgnc_db_connection => (
  isa      => 'HGNC::DB::Connection',
  is       => 'ro',
  default  => sub{HGNC::DB::Connection->new(db => 'vgnc_public')},
);

has vgnc_sql => (
  isa      => 'Str',
  is       => 'ro',
  init_arg => undef,
  lazy     => 1,
  builder => '_build_vgnc_sql'
);

no Moose::Role; 

1;