package HGNC::DB::Accessor::GeneGroup::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
# use Sort::Naturally;
use Sort::Naturally::Roman;
use namespace::autoclean;

has all_genegroups => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_all_genegroups'
);

with 'HGNC::DB::Accessor';

sub _build_sql{
  return q{
    SELECT f.id AS group_id,
             f.name AS ggroup,
             f.abbreviation AS root_symbol
        FROM family_new f
    ORDER BY ggroup
  };
}

sub _build_all_genegroups {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @for_json;
  
  while (my $row = $sth->fetchrow_hashref){
    my $genegroup = {};
    $genegroup->{groupName} = fix_latin($row->{ggroup});
    $genegroup->{groupID} = $row->{group_id};
    $genegroup->{rootSymbol} = $row->{root_symbol};
    push @for_json, $genegroup;
  }
  $sth->finish;
  
  @for_json = sort { rcmp($a->{groupName}, $b->{groupName})} @for_json;

  if(scalar @for_json){
    return \@for_json;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;