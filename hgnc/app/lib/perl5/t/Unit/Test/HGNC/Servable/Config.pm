package Test::HGNC::Servable::Config;

use Test::Class::Moose;
use HGNC::Servable::Config;

sub test_servable_config {
  isa_ok $HGNC::Servable::Config, 'HASH', '$HGNC::Servable::Config';
  foreach my $key (keys %{$HGNC::Servable::Config}){
    isa_ok $HGNC::Servable::Config->{$key}, 'HASH', "$key config";
    foreach my $type (qw(solr db)){
      ok exists $HGNC::Servable::Config->{$key}{$type}, "should have conf for $type";
      if($type eq 'solr'){
        foreach my $attrib (qw(host port db_suffix)){
          ok exists $HGNC::Servable::Config->{$key}{$type}{$attrib}, "should have conf for $type with $attrib";
        }
      }
      elsif ($type eq 'db'){
        foreach my $attrib (qw(host user passwd port)){
          ok exists $HGNC::Servable::Config->{$key}{$type}{$attrib}, "should have conf for $type with $attrib";
        }
      }
    }
  }
}

1;