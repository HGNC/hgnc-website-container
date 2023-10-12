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
  },
  'biomart' => {
    'host' => $ENV{BIOMART_HOST}
  },
  'vgnc' => {
    'host' => $ENV{VGNC_HOST}
  },
  'rest' => {
    'host' => $ENV{REST_HOST}
  },
};

1;
__END__
