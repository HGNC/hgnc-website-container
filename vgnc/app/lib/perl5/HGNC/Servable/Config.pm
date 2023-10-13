package HGNC::Servable::Config;

$HGNC::Servable::Config = {
  'localhost.localdomain' => {
    'solr' => {
      'host'      => 'http://ves-hx-d6.ebi.ac.uk',
      'port'      => 8986,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'genenames.docker' => {    # was used by centos 6 dev.
    'solr' => {
      'host'      => 'http://solr',
      'port'      => 8983,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'hgncdb',
      'user'   => 'root',
      'passwd' => 'root',
      'port'   => 3306
    }
  },
  'genenames-dev' => {    # used by centos 7 dev
    'solr' => {
      'host'      => 'http://solr',
      'port'      => 8983,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'hgncdb',
      'user'   => 'root',
      'passwd' => 'root',
      'port'   => 3306
    }
  },
  'genenames-vgnc-dev' => {    # used by centos 7 dev
    'solr' => {
      'host'      => 'http://solr',
      'port'      => 8983,
      'db_suffix' => '-dev'
    },
    'db' => {
      'host'   => 'hgncdb',
      'user'   => 'root',
      'passwd' => 'root',
      'port'   => 3306
    }
  },
  'ves-hx-bd.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-hx-d6.ebi.ac.uk',
      'port'      => 8986,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'ves-hx-d5.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-hx-d6.ebi.ac.uk',
      'port'      => 8986,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'ves-hx-d4.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-hx-d6.ebi.ac.uk',
      'port'      => 8986,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'ves-oy-d4.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-oy-d6.ebi.ac.uk',
      'port'      => 8983,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'ves-oy-d5.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-oy-d6.ebi.ac.uk',
      'port'      => 8983,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'ves-pg-d4.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-pg-d6.ebi.ac.uk',
      'port'      => 8983,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'ves-pg-d5.ebi.ac.uk' => {
    'solr' => {
      'host'      => 'http://ves-pg-d6.ebi.ac.uk',
      'port'      => 8983,
      'db_suffix' => ''
    },
    'db' => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  }
};

1;
__END__
