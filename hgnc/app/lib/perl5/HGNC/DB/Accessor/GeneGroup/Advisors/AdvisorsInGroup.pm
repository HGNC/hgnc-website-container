package HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup;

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

has advisors => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_advisors'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select s.name, s.address, s.url
    from family_has_specialist fs, specialist s
    where fs.specialist_id = s.id
    and fs.fam_id = ?
  };
};

sub _build_advisors {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my @ads;
  while (my $row = $sth->fetchrow_hashref){
    my $ad = {
      name => fix_latin($row->{name}),
    };
    $ad->{address} = $row->{address} if $row->{address};
    $ad->{url} = $row->{url} if $row->{url};
    push @ads, $ad;
  }
  $sth->finish;
  if(scalar @ads){
    my @ads = sort { ncmp($a->{name}, $b->{name})} @ads;
    return \@ads;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;