package VGNC::DB::Connection;

use Modern::Perl '2010';
use Moose;
use VGNC::DB::Schema;

extends 'HGNC::DB::Connection';

with 'VGNC::Servable';

has schema => (
  is        => 'ro',
  isa       => sub { my $self = shift; $self->server_config->{db}->{schema_type}},
  predicate => '_has_schema',
  init_arg  => undef,
);


sub ping_schema {
  my ( $self, $dbname ) = @_;
  if ( $self->has_schema ){
    return 1 if $self->schema->storage->connected;
    eval { $self->_set_schema($dbname) };
    return 0 if $@;
    return 1 if $self->schema->storage->connected;
    return 0;
  }
  eval { $self->_set_schema };
  return 0 if $@;
  return 1 if $self->schema->storage->connected;
  return 0; 
}

sub connect {
  my ( $self, $dbname ) = @_;
  my $true_db_name = sprintf '%s%s', $dbname, $self->server_config->{db}->{db_suffix};
  if ( $self->_has_schema ) {
    if (!$self->schema->ping_schema ){
      $self->_set_schema($dbname);
      return $self;
    }    
    elsif ( defined $self->connected_to && $self->connected_to eq $true_db_name){
      return $self;
    } else {
      $self->schema->storage->dbh->disconnect() or confess 'Cannot disconnect';
      $self->_set_schema($dbname);
      return $self->schema;
    }
  } 
	$self->_set_schema($dbname);
		
  if ( $self->_has_dbh ) {
    if ( !$self->dbh->ping ) {
      $self->_set_dbh($dbname);
      return $self;
    }
    elsif ( defined $self->connected_to && $self->connected_to eq $dbname ) {
      return $self;
    }
    else {
      $self->dbh->disconnect() or confess 'Cannot disconnect';
      $self->_set_dbh($dbname);
      return $self;
    }
  }
  $self->_set_dbh($dbname); 
  $self->db($dbname) if $self->db ne $dbname;
	 
  return $self;
}

sub _set_schema {
  my ( $self, $dbname) = @_;
  my $true_db_name = sprintf '%s%s', $dbname, $self->server_config->{db}->{db_suffix};
  my $dsn = sprintf 'DBI:mysql:database=%s;host=%s;port=%s', $true_db_name, $self->server_config->{db}->{host}, $self->server_config->{db}->{port};
  my $schema = $self->server_config->{db}->{schema_type}->connect(
		$dsn, 
		$self->server_config->{db}->{user}, 
		$self->server_config->{db}->{passwd}
	) or confess 'Database connection not made';
  $self->{schema} = $schema;
  $self->{connected_to} = $true_db_name;
}

sub DEMOLISH {
  my $self = shift;
  if ( $self->_has_schema ){
    $self->schema->storage->dbh->disconnect or confess 'Cannot disconnect';
  } 
  if ( $self->_has_dbh ) {
    $self->dbh->disconnect() or confess "Cannot disconnect";
  }   
}

no Moose;
__PACKAGE__->meta->make_immutable;
1;
