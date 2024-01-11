package HGNC::Servable::Config;

$HGNC::Servable::Config = {
  'solr' => {
    'host'      => $ENV{SOLR_HOST},
    'port'      => $ENV{SOLR_PORT},
    'db_suffix' => $ENV{HGNC_DATA_SUFFIX},
  },
  'db' => {
    'host'      => $ENV{DB_HOST},
    'user'      => $ENV{DB_USER},
    'passwd'    => $ENV{DB_PASS},
    'port'      => $ENV{DB_PORT},
    'db_suffix' => $ENV{HGNC_DATA_SUFFIX},
  },
  'biomart' => {
    'host' => $ENV{BIOMART_HOST}
  },
  'vgnc' => {
    'host' => $ENV{VGNC_HOST},
    'db_suffix' => $ENV{VGNC_DATA_SUFFIX}
  },
  'rest' => {
    'host' => $ENV{REST_HOST}
  },
};

1;
__END__
