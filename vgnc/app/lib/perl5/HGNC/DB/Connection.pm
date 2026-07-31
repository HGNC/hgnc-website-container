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

my %SNAPSHOT_GUARD_TABLE_MIN_ROWS = (
  pub_hgnc       => 1000,
  hcop_orthologs => 100000,
);
my $SNAPSHOT_BASELINE_RATIO = 0.90;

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
  my $true_db_name = $self->_resolve_true_db_name($dbname);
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

sub _configured_db_suffix {
  my ( $self, $dbname ) = @_;

  if ( $dbname eq q{vgnc_public} ) {
    # Prefer a dedicated {vgnc} block when present (HGNC app keeps the VGNC
    # suffix separate from the {db} HGNC suffix). Fall back to {db} so the
    # VGNC app - whose server_config has no {vgnc} block - still resolves the
    # configured date suffix instead of connecting to a bare "vgnc_public".
    my $vgnc_suffix = $self->server_config->{vgnc}->{db_suffix};
    return $vgnc_suffix if defined $vgnc_suffix;
  }

  return $self->server_config->{db}->{db_suffix};
}

sub _configured_db_name {
  my ( $self, $dbname ) = @_;
  my $suffix = $self->_configured_db_suffix($dbname);
  $suffix = q{} unless defined $suffix;
  return sprintf '%s%s', $dbname, $suffix;
}

sub _latest_dated_database_for_prefix {
  my ( $self, $prefix, $database_names ) = @_;
  return undef unless defined $prefix;
  return undef unless ref $database_names eq 'ARRAY';

  my $quoted_prefix = quotemeta $prefix;
  my ( $latest_name, $latest_stamp );

  for my $db_name ( @{$database_names} ) {
    next unless defined $db_name;
    next unless $db_name =~ m/^${quoted_prefix}_(\d{4})_(\d{2})_(\d{2})$/;

    my $stamp = sprintf '%04d%02d%02d', $1, $2, $3;
    if ( !defined $latest_stamp || $stamp gt $latest_stamp ) {
      $latest_stamp = $stamp;
      $latest_name = $db_name;
    }
  }

  return $latest_name;
}

sub _dated_databases_for_prefix_desc {
  my ( $self, $prefix, $database_names ) = @_;
  return [] unless defined $prefix;
  return [] unless ref $database_names eq 'ARRAY';

  my $quoted_prefix = quotemeta $prefix;
  my @dated_databases;

  for my $db_name ( @{$database_names} ) {
    next unless defined $db_name;
    next unless $db_name =~ m/^${quoted_prefix}_(\d{4})_(\d{2})_(\d{2})$/;

    push @dated_databases, {
      db_name => $db_name,
      stamp   => sprintf( '%04d%02d%02d', $1, $2, $3 ),
    };
  }

  my @sorted_databases = map { $_->{db_name} }
    sort { $b->{stamp} cmp $a->{stamp} }
    @dated_databases;

  return \@sorted_databases;
}

sub _snapshot_metrics_meet_guard_minimums {
  my ( $self, $snapshot_metrics ) = @_;
  return 0 unless ref $snapshot_metrics eq 'HASH';

  for my $table_name ( keys %SNAPSHOT_GUARD_TABLE_MIN_ROWS ) {
    return 0 unless exists $snapshot_metrics->{$table_name};

    my $row_estimate = $snapshot_metrics->{$table_name};
    $row_estimate = 0 unless defined $row_estimate;
    return 0 unless $row_estimate >= $SNAPSHOT_GUARD_TABLE_MIN_ROWS{$table_name};
  }

  return 1;
}

sub _snapshot_metrics_meet_baseline {
  my ( $self, $snapshot_metrics, $baseline_metrics ) = @_;
  return 0 unless ref $snapshot_metrics eq 'HASH';
  return 0 unless ref $baseline_metrics eq 'HASH';

  for my $table_name ( keys %SNAPSHOT_GUARD_TABLE_MIN_ROWS ) {
    return 0 unless exists $snapshot_metrics->{$table_name};
    return 0 unless exists $baseline_metrics->{$table_name};

    my $candidate_rows = $snapshot_metrics->{$table_name};
    my $baseline_rows  = $baseline_metrics->{$table_name};

    $candidate_rows = 0 unless defined $candidate_rows;
    $baseline_rows  = 0 unless defined $baseline_rows;

    return 0 if $baseline_rows <= 0;

    my $minimum_rows = $baseline_rows * $SNAPSHOT_BASELINE_RATIO;
    return 0 if $candidate_rows < $minimum_rows;
  }

  return 1;
}

sub _latest_ready_dated_database_for_prefix {
  my ( $self, $prefix, $database_names, $snapshot_metrics_by_database ) = @_;

  my $dated_databases = $self->_dated_databases_for_prefix_desc( $prefix, $database_names );
  return undef unless @{$dated_databases};

  return $dated_databases->[0]
    unless ref $snapshot_metrics_by_database eq 'HASH' && scalar keys %{$snapshot_metrics_by_database};

  for ( my $idx = 0; $idx <= $#{$dated_databases}; $idx++ ) {
    my $candidate_db_name = $dated_databases->[$idx];
    my $candidate_metrics = $snapshot_metrics_by_database->{$candidate_db_name};

    next unless $self->_snapshot_metrics_meet_guard_minimums($candidate_metrics);

    my $baseline_metrics;
    for ( my $older_idx = $idx + 1; $older_idx <= $#{$dated_databases}; $older_idx++ ) {
      my $older_db_name = $dated_databases->[$older_idx];
      my $older_metrics = $snapshot_metrics_by_database->{$older_db_name};

      next unless $self->_snapshot_metrics_meet_guard_minimums($older_metrics);

      $baseline_metrics = $older_metrics;
      last;
    }

    if ($baseline_metrics) {
      next unless $self->_snapshot_metrics_meet_baseline( $candidate_metrics, $baseline_metrics );
    }

    return $candidate_db_name;
  }

  return undef;
}

sub _database_exists_in_list {
  my ( $self, $db_name, $database_names ) = @_;
  return 0 unless defined $db_name;
  return 0 unless ref $database_names eq 'ARRAY';

  for my $candidate ( @{$database_names} ) {
    return 1 if defined $candidate && $candidate eq $db_name;
  }

  return 0;
}

sub _resolve_database_name_from_list {
  my ( $self, $dbname, $configured_db_name, $database_names, $snapshot_metrics_by_database ) = @_;
  return $configured_db_name unless ref $database_names eq 'ARRAY';

  if ( $dbname eq 'g4public' ) {
    my $latest_ready = $self->_latest_ready_dated_database_for_prefix(
      $dbname,
      $database_names,
      $snapshot_metrics_by_database,
    );

    return $latest_ready if defined $latest_ready;

    my $dated_databases = $self->_dated_databases_for_prefix_desc( $dbname, $database_names );

    my $configured_db_name_has_suffix =
      defined $configured_db_name && $configured_db_name ne $dbname;

    return $configured_db_name
      if $configured_db_name_has_suffix
      && $self->_database_exists_in_list( $configured_db_name, $database_names );

    if ( @{$dated_databases} > 1 ) {
      # Pipeline loads can expose a newer dated schema before it is query-ready.
      # If readiness checks reject every candidate and no explicit HGNC suffix is
      # configured, stay on the previous dated snapshot rather than a bare
      # unsuffixed "g4public".
      return $dated_databases->[1];
    }

    if ( @{$dated_databases} == 1 ) {
      return $dated_databases->[0];
    }

    return $configured_db_name
      if $self->_database_exists_in_list( $configured_db_name, $database_names );

    # Do not select an unsuffixed g4public schema as a fallback.
    # If no dated snapshot can be proven ready, prefer the configured
    # suffixed snapshot name (or the caller-configured value) and let
    # connection errors surface explicitly.
    return $configured_db_name;
  }

  return $configured_db_name
    if $self->_database_exists_in_list( $configured_db_name, $database_names );

  return $dbname
    if $self->_database_exists_in_list( $dbname, $database_names );

  return $configured_db_name;
}

sub _connect_server_dbh {
  my ($self) = @_;

  my $dsn = sprintf 'DBI:mysql:host=%s;port=%s',
    $self->server_config->{db}->{host},
    $self->server_config->{db}->{port};

  my $dbh = DBI->connect(
    $dsn,
    $self->server_config->{db}->{user},
    $self->server_config->{db}->{passwd},
    { RaiseError => 1, PrintError => 0, mysql_enable_utf8 => 1 },
  ) or confess "Database connection not made: $DBI::errstr";

  return $dbh;
}

sub _list_databases {
  my ($self) = @_;

  my $dbh = $self->_connect_server_dbh();

  my $sth = $dbh->prepare('SHOW DATABASES');
  $sth->execute();

  my @database_names;
  while ( my ($database_name) = $sth->fetchrow_array() ) {
    push @database_names, $database_name;
  }

  $sth->finish();
  $dbh->disconnect() or confess 'Cannot disconnect';

  return \@database_names;
}

sub _snapshot_metrics_for_databases {
  my ( $self, $database_names ) = @_;
  return {} unless ref $database_names eq 'ARRAY';

  my @safe_database_names = grep { defined $_ && $_ =~ m/^\w+$/ } @{$database_names};
  return {} unless @safe_database_names;

  my @guard_table_names = keys %SNAPSHOT_GUARD_TABLE_MIN_ROWS;
  return {} unless @guard_table_names;

  my $dbh = $self->_connect_server_dbh();

  my $database_placeholders = join q{,}, (q{?}) x @safe_database_names;
  my $table_placeholders    = join q{,}, (q{?}) x @guard_table_names;

  my $sql = sprintf(
    'SELECT table_schema, table_name, table_rows FROM information_schema.tables WHERE table_schema IN (%s) AND table_name IN (%s)',
    $database_placeholders,
    $table_placeholders,
  );

  my $sth = $dbh->prepare($sql);
  $sth->execute( @safe_database_names, @guard_table_names );

  my %snapshot_metrics;

  while ( my ( $table_schema, $table_name, $table_rows ) = $sth->fetchrow_array() ) {
    $table_rows = 0 unless defined $table_rows;
    $snapshot_metrics{$table_schema}{$table_name} = $table_rows;
  }

  $sth->finish();
  $dbh->disconnect() or confess 'Cannot disconnect';

  return \%snapshot_metrics;
}

sub _resolve_true_db_name {
  my ( $self, $dbname ) = @_;

  my $configured_db_name = $self->_configured_db_name($dbname);
  return $configured_db_name unless $dbname eq 'g4public';

  my $database_names = eval { $self->_list_databases() };
  my $snapshot_metrics_by_database = {};
  my $resolved_db_name = $configured_db_name;

  if ( !$@ && defined $database_names ) {
    my $dated_databases = $self->_dated_databases_for_prefix_desc( $dbname, $database_names );
    if ( @{$dated_databases} ) {
      my $metrics = eval { $self->_snapshot_metrics_for_databases($dated_databases) };
      $snapshot_metrics_by_database = $metrics if !$@ && defined $metrics;
    }

    $resolved_db_name = $self->_resolve_database_name_from_list(
      $dbname,
      $configured_db_name,
      $database_names,
      $snapshot_metrics_by_database,
    );
  }

  return $resolved_db_name;
}

sub _set_dbh {
  my ( $self, $dbname ) = @_;
  my $true_db_name = $self->_resolve_true_db_name($dbname);
  my $dsn = sprintf 'DBI:mysql:database=%s;host=%s;port=%s', $true_db_name, $self->server_config->{db}->{host}, $self->server_config->{db}->{port};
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
