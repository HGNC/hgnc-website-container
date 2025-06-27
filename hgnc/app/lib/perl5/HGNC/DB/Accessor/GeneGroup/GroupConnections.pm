package HGNC::DB::Accessor::GeneGroup::GroupConnections;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has connections => (
  isa => 'Maybe[ArrayRef]',
  is => 'ro',
  lazy => 1,
  builder => '_build_connections',
  init_arg => undef
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  my $self = shift;
  return q{
    select id, name, result.distance as level, hierarchy_closure.parent_fam_id as link
    from (
      select fn2.id as id, fn2.name as name, hc.distance AS distance
      from family_new fn, hierarchy_closure hc, family_new fn2
      where fn.id = ?
      and hc.parent_fam_id = fn.id
      and fn2.id = hc.child_fam_id
      UNION
      select fn2.id as id, fn2.name as name, hc.distance * -1 AS distance
      from family_new fn, hierarchy_closure hc, family_new fn2
      where fn.id = ?
      and hc.child_fam_id = fn.id
      and fn2.id = hc.parent_fam_id
    ) result, hierarchy_closure
    where hierarchy_closure.child_fam_id = result.id
    and hierarchy_closure.distance <= 1
    and hierarchy_closure.parent_fam_id IN (
      select fn2.id as id
      from family_new fn, hierarchy_closure hc, family_new fn2
      where fn.id = ?
      and hc.parent_fam_id = fn.id
      and fn2.id = hc.child_fam_id
      UNION
      select fn2.id as id
      from family_new fn, hierarchy_closure hc, family_new fn2
      where fn.id = ?
      and hc.child_fam_id = fn.id
      and fn2.id = hc.parent_fam_id
    )
    order by level, link, id
  };
}

sub check_level {
  my($prev, $current) = @_;
  #prev is an arryref of hashrefs and so is current
  my @current_ids = map {$_->{id}} @$current;
  PREV_HASH: for (my $i=0; $i<scalar @$prev; $i++){
    foreach my $current_id (@current_ids){
      if($prev->[$i]->{id} == $current_id){
        if($prev->[$i]->{level} >= 0){
          $prev->[$i] = undef;
          next PREV_HASH;
        }
        else {
          @$current = grep { $_->{id} != $current_id } @$current;
          next PREV_HASH;
        }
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
    return \@result if scalar @result;
    return undef;
  }
}
no Moose;
__PACKAGE__->meta->make_immutable;
