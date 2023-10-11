package HGNC::DB::Accessor::Gene::SymbolCheckGenes;

use Modern::Perl '2010';
use Moose;
use namespace::autoclean;


has genes => (
  is => 'ro',
  isa => 'HashRef',
  lazy => 1,
  builder => '_build_genes'
);

has case => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    SELECT pub_hgnc.gd_hgnc_id,
           pub_hgnc.gd_app_sym,
           pub_hgnc.gd_prev_sym,
           pub_hgnc.gd_aliases,
           pub_hgnc.gd_pub_chrom_map,
           pub_hgnc.gd_app_name,
           pub_hgnc.gd_status
    FROM pub_hgnc
    WHERE gd_status = 'Approved'
    OR gd_status = 'Entry Withdrawn'
  };
}

sub _build_genes {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my $data = {};
  while(my $row = $sth->fetchrow_hashref){
    my $symbol_key = $row->{gd_app_sym};
    $symbol_key =~ s/~withdrawn//;
    $symbol_key = uc $symbol_key if $self->case eq 'insensitive';
    
    if($row->{gd_status} eq 'Approved'){
      if ( $data->{$row->{gd_app_sym}} ) {
        unshift @{ $data->{$symbol_key} }, {
          hgncId         => $row->{gd_hgnc_id},
          matchType      => 'Approved symbol',
          approvedSymbol => $row->{gd_app_sym},
          approvedName   => $row->{gd_app_name},
          location        => $row->{gd_pub_chrom_map}
        };
      }
      else{
        #my $symbol_key = $row->{gd_app_sym}; 
        $data->{$symbol_key} = [{
          hgncId         => $row->{gd_hgnc_id},
          matchType      => 'Approved symbol',
          approvedSymbol => $row->{gd_app_sym},
          approvedName   => $row->{gd_app_name},
          location        => $row->{gd_pub_chrom_map}
        }];
      }

      if($row->{gd_prev_sym}){
        foreach my $prev_sym (split m/,\s?/, $row->{gd_prev_sym}){
          $prev_sym = uc $prev_sym if $self->case eq 'insensitive';
          if ( $data->{$prev_sym} ) {
            push @{ $data->{$prev_sym} }, {
              hgncId         => $row->{gd_hgnc_id},
              matchType      => 'Previous symbol',
              approvedSymbol => $row->{gd_app_sym},
              approvedName   => $row->{gd_app_name},
              location        => $row->{gd_pub_chrom_map}
            };
          }
          else{
            $data->{$prev_sym} = [{
              hgncId         => $row->{gd_hgnc_id},
              matchType      => 'Previous symbol',
              approvedSymbol => $row->{gd_app_sym},
              approvedName   => $row->{gd_app_name},
              location        => $row->{gd_pub_chrom_map}
            }];
          }          
        }
      }
      if($row->{gd_aliases}){
        foreach my $alias(split m/,\s?/, $row->{gd_aliases}){
          $alias = uc $alias if $self->case eq 'insensitive';
          if ( $data->{$alias} ) {
            push @{ $data->{$alias} }, {
              hgncId         => $row->{gd_hgnc_id},
              matchType      => 'Alias symbol',
              approvedSymbol => $row->{gd_app_sym},
              approvedName   => $row->{gd_app_name},
              location        => $row->{gd_pub_chrom_map}
            };
          }
          else{
            $data->{$alias} = [{
              hgncId         => $row->{gd_hgnc_id},
              matchType      => 'Alias symbol',
              approvedSymbol => $row->{gd_app_sym},
              approvedName   => $row->{gd_app_name},
              location        => $row->{gd_pub_chrom_map}
            }];
          }
        }
      }
    }
    else{
      if ( $data->{$row->{gd_app_sym}} ) {
        unshift @{ $data->{$symbol_key} }, {
          hgncId         => $row->{gd_hgnc_id},
          matchType      => 'Entry withdrawn',
          approvedSymbol => $row->{gd_app_sym},
          approvedName   => '',
          location        => ''
        };
      }
      else{
        $data->{$symbol_key} = [{
          hgncId         => $row->{gd_hgnc_id},
          matchType      => 'Entry withdrawn',
          approvedSymbol => $row->{gd_app_sym},
          approvedName   => '',
          location        => ''
        }];
      }
    }
  }
  return $data;
}

__PACKAGE__->meta->make_immutable;