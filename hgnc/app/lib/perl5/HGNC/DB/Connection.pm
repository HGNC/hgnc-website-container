package HGNC::DB::Connection;

use Modern::Perl '2010';
use Moose;
use DBI;
use namespace::autoclean;

#========================
# Class Attributes
#========================
has dbh => (
  is => 'ro',
  isa => 'DBI::db',
  init_arg => undef,
  predicate => '_has_dbh'
);

has connected_to => (
  is => 'ro',
  isa => 'Maybe[Str]',
  init_arg => undef,
  default => undef
);

has db => (
  is => 'rw',
  isa => 'Str',
  required => 1
);

#========================
# Role assignments
#========================
with 'HGNC::Servable';

#========================
# Methods
#========================
sub ping {
  my ( $self, $dbname ) = @_;
  if ( $self->_has_dbh ) {
      return 1 if $self->dbh->ping;
      eval{ $self->_set_dbh($dbname) };
      return 0 if $@;
      return 1 if $self->dbh->ping;
      return 0;
  }
  eval{ $self->_set_dbh($dbname) };
  return 0 if $@;
  return 1 if $self->dbh->ping;
  return 0;
}

sub connect {
  my ( $self, $dbname ) = @_;
  my $true_db_name = sprintf '%s%s', $dbname, $self->server_config->{db}->{db_suffix};
  # vgnc_public takes the VGNC_DATA_SUFFIX, not the default HGNC_DATA_SUFFIX (Servable::Config vgnc block).
  if($dbname eq 'vgnc_public'){
    $true_db_name = sprintf '%s%s', $dbname, $self->server_config->{vgnc}->{db_suffix};
  }
  if ( $self->_has_dbh ) {
    if ( !$self->dbh->ping ) {
      $self->_set_dbh($dbname);
      return $self;
    }
    elsif ( defined $self->connected_to && $self->connected_to eq $true_db_name ) {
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

sub _set_dbh {
  my ( $self, $dbname ) = @_;
  my $true_db_name = sprintf '%s%s', $dbname, $self->server_config->{db}->{db_suffix};
  # vgnc_public suffix override as in connect() above: VGNC_DATA_SUFFIX, not the default HGNC_DATA_SUFFIX.
  if($dbname eq 'vgnc_public'){
    $true_db_name = sprintf '%s%s', $dbname, $self->server_config->{vgnc}->{db_suffix};
  }
  # ssl_mode=DISABLED is deliberate: this DBI leg authenticates root@'%'
  # over TCP against its mysql_native_password row, with no TLS. The
  # post-restart TLS-warm runbook for this fast-auth leg is the
  # superproject README.md "Fast-auth trap" section.
  my $dsn = sprintf 'DBI:mysql:database=%s;host=%s;port=%s;ssl_mode=DISABLED', $true_db_name, $self->server_config->{db}->{host}, $self->server_config->{db}->{port};
  my $dbh = DBI->connect(
    $dsn, $self->server_config->{db}->{user}, $self->server_config->{db}->{passwd}, { RaiseError => 1, mysql_enable_utf8 => 1}
  ) or confess "Database connection not made: $DBI::errstr";
  $self->{dbh}          = $dbh;
  $self->{connected_to} = $true_db_name;
}

sub DEMOLISH {
  my $self = shift;
  if ( $self->_has_dbh ) {
    $self->dbh->disconnect() or confess "Cannot disconnect";
  }
}

sub BUILD {
  my $self = shift;
  $self->connect($self->db);
}

no Moose;
__PACKAGE__->meta->make_immutable;
1;