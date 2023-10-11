package Test::HGNC::Servable;

use Test::Class::Moose::Role;

with 'Test::Class::Moose::Role::AutoUse';


sub test_constructor {
  my $self = shift;
  can_ok $self->class_name, qw(server_config);
}

sub test_server_config {
  my $self = shift;
  my $exp = {
    'db' => {
              'passwd' => 'root',
              'user' => 'root',
              'port' => 3306,
              'host' => 'hgncdb'
            },
    'solr' => {
                'db_suffix' => '-dev',
                'port' => 8983,
                'host' => 'http://solr'
              }
  };
  cmp_deeply $self->mock_class->server_config, $exp, 'should retrieve correct server config';
}

1;