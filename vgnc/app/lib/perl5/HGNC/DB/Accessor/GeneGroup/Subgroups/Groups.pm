package HGNC::DB::Accessor::GeneGroup::Subgroups::Groups;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use Sort::Naturally::Roman;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has subgroups => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_subgroups'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select f.id,
           f.name,
           f.abbreviation
    FROM family_new f, hierarchy h
    where h.parent_fam_id = ?
    and h.child_fam_id = f.id
  };
}

sub _build_subgroups {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my @subs;
  while (my $row = $sth->fetchrow_hashref){
    my $sub = {
      groupName => fix_latin($row->{name}),
      groupID   => $row->{id},
      rootSymbol => $row->{abbreviation}
    };
    push @subs, $sub;
  }
  $sth->finish;
  if(scalar @subs){
    my @subs = sort { rcmp($a->{groupName}, $b->{groupName})} @subs;
    return \@subs;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;