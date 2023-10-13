package VGNC::DB::Schema;

use strict;
use warnings;

use base qw/DBIx::Class::Schema/;

__PACKAGE__->load_namespaces();
__PACKAGE__->load_components(qw(TimeStamp));
1;