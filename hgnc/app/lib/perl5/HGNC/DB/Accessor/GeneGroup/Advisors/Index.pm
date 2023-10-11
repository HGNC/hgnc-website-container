package HGNC::DB::Accessor::GeneGroup::Advisors::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use namespace::autoclean;

has all_genegroup_advisors => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_all_genegroup_advisors'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    SELECT f.id AS group_id,
             f.name AS group_name,
             f.abbreviation AS root_symbol,
             s.name,
             s.address,
             s.url
        FROM family_new f,
             specialist s,
             family_has_specialist fhs
       WHERE f.id =  fhs.fam_id
         AND fhs.specialist_id = s.id
    ORDER BY group_name, name
  };
};

sub _build_all_genegroup_advisors {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @for_json;
  my $current_id = 0;
  my $prev_genegroup;
  while (my $row = $sth->fetchrow_hashref){
    if($row->{family_id} eq $current_id){
      push @{$prev_genegroup->{advisors}}, {
        name => $row->{name},
        address => $row->{address},
        url => $row->{url}
      };
    }
    else {
      if($prev_genegroup){
        push @for_json, $prev_genegroup;
      }
      
      $current_id = $row->{group_id};
      $prev_genegroup = {};
      $prev_genegroup->{groupID} = $row->{group_id};
      $prev_genegroup->{groupName} = fix_latin($row->{group_name});
      $prev_genegroup->{groupAbbrev} = $row->{root_symbol};
      my @advisors;
      push @advisors, {
        name => fix_latin($row->{name}),
        address => fix_latin($row->{address}),
        url => $row->{url}
      };
      $prev_genegroup->{advisors} = \@advisors;
    }
  }
  push @for_json, $prev_genegroup if $prev_genegroup;
  $sth->finish;
  if(scalar @for_json){
    return \@for_json;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;