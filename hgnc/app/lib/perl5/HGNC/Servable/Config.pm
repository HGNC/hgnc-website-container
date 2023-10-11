package HGNC::Servable::Config;

$HGNC::Servable::Config = {
  'solr' => {
    'host'      => $ENV{SOLR_HOST},
    'port'      => $ENV{SOLR_PORT},
    'db_suffix' => ''
  },
  'db' => {
    'host'   => $ENV{DB_HOST},
    'user'   => $ENV{DB_USER},
    'passwd' => $ENV{DB_PASS},
    'port'   => $ENV{DB_PORT}
  }
};

1;
__END__
