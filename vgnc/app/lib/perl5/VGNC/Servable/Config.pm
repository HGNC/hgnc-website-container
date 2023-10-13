package VGNC::Servable::Config;

$VGNC::Servable::Config = {
  'solr' => {
    'host'      => $ENV{SOLR_HOST},
    'port'      => $ENV{SOLR_PORT},
    'db_prefix' => 'vgnc_'
  },
  'db' => {
    'host'   => $ENV{DB_HOST},
    'user'   => $ENV{DB_USER},
    'passwd' => $ENV{DB_PASS},
    'port'   => $ENV{DB_PORT},
    'schema_type' => 'VGNC::DB::Schema'
  },
  'biomart' => {
    'host' => $ENV{BIOMART_HOST}
  },
  'hgnc' => {
    'host' => $ENV{HGNC_HOST}
  },
  'rest' => {
    'host' => $ENV{REST_HOST}
  }
};

1;
__END__
