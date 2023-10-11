package HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has resources => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_resources'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select r.name, r.url
    from family_has_external_resource fhr, external_resource r
    where fhr.ext_id = r.id
    and fhr.family_id = ?
  };
};

sub _build_resources {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my @rs;
  while (my $row = $sth->fetchrow_hashref){
    my $r = {
      name => fix_latin($row->{name}),
    };
    $r->{url} = $row->{url} if $row->{url};
    push @rs, $r;
  }
  $sth->finish;
  if(scalar @rs){
    my @rs = sort { ncmp($a->{name}, $b->{name})} @rs;
    return \@rs;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;