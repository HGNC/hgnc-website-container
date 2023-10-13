package VGNC::DB::Accessor::GeneGroup::GroupConnections;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose;
use Sort::Naturally qw(ncmp);
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::GroupConnections';

with 'VGNC::DB::Accessor';

sub check_level {
  my($prev, $current) = @_;
  #prev is an arryref of hashrefs and so is current
  my @current_ids = map {$_->{id}} @$current;
  
  PREV_HASH: for (my $i=0; $i<scalar @$prev; $i++){
    foreach my $current_id (@current_ids){
      if($prev->[$i]->{id} == $current_id){
        $prev->[$i] = undef;
        next PREV_HASH;
      }
    }
  }
  my @new_prev = grep defined, @$prev;
  return \@new_prev;
}

sub _build_connections {
  my $self = shift;
  my $id = $self->id;

  if (defined $id && $id =~ m/^\d+$/){
    my $sth = $self->db_connection->dbh->prepare($self->sql);
    $sth->execute($id, $id, $id, $id);

    my @cleaned;
    my %cleaned;
    while(my $row = $sth->fetchrow_hashref){
      if(exists $cleaned{$row->{id}}){
        next if $row->{id} == $row->{link};
        if($cleaned{$row->{id}}->{id} == $cleaned{$row->{id}}->{link}){
          $cleaned[$cleaned{$row->{id}}->{el}] = undef;
          push @cleaned, {
            id    => $row->{id},
            level => $row->{level},
            name  => $row->{name},
            link  => $row->{link}
          };
          $cleaned{$row->{id}}->{el} = $#cleaned;
          $cleaned{$row->{id}}->{link} = $row->{link};
        }
        else{
          push @cleaned, {
            id    => $row->{id},
            level => $row->{level},
            name  => $row->{name},
            link  => $row->{link}
          };
          $cleaned{$row->{id}}->{el} = $#cleaned;
          $cleaned{$row->{id}}->{link} = $row->{link};
        }

      }
      else{
        push @cleaned, {
          id    => $row->{id},
          level => $row->{level},
          name  => $row->{name},
          link  => $row->{link}
        };
        $cleaned{$row->{id}} = {
          id    => $row->{id},
          level => $row->{level},
          name  => $row->{name},
          link  => $row->{link},
          el    => $#cleaned
        };
      }
    }
    @cleaned = grep defined, @cleaned;
		
    my @result = ();
    my $level = [];
    ROW: foreach my $row (@cleaned){  
      if(scalar @$level && $level->[-1]->{level} != $row->{level}){ 
        
        if(scalar @result){
          $result[-1] = check_level($result[-1], $level);
          push @result, $level;
        }
        else{
          push @result, $level;
        }
        
        $level = [];
      }
      if(scalar @$level){
        foreach my $fam (@$level){
          if($fam->{id} == $row->{id}){
            push @{$fam->{link}}, $row->{link};
            next ROW;
          }
        }
      }
      push @$level, {
        id    => $row->{id},
        name  => $row->{name},
        level => $row->{level},
        link  => [$row->{link}]
      };
    }

    if(scalar @$level){
      if(scalar @result){
        $result[-1] = check_level($result[-1], $level);
        push @result, $level;
      }
      else{
        push @result, $level;
      }
    }
    
    my @sorted_result;
    foreach my $temp_level (@result){
    	my @sorted = sort { ncmp($a->{name}, $b->{name})} @$temp_level;
      push @sorted_result, \@sorted;
    }

    return \@sorted_result if scalar @sorted_result;
    return undef;
  }
}

no Moose;
__PACKAGE__->meta->make_immutable;
