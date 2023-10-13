package VGNC::DB::Accessor::GeneGroup::Supergroups::Groups;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use Sort::Naturally;
use namespace::autoclean;

has group => (
  is => 'ro',
  required => 1,
);

extends 'HGNC::DB::Accessor::GeneGroup::Supergroups::Groups';

with 'VGNC::DB::Accessor';

sub _build_supergroups {
  my $self = shift;
	my @sups;

	foreach my $superfamily ($self->group->superfamilies){
		my $parent = $superfamily->parent_family;
  	my $sup = {
      groupName => fix_latin($parent->name),
      groupID   => $parent->id,
      rootSymbol => $parent->abbreviation
  	};
  	push @sups, $sup;
	}

  if(scalar @sups){
    my @sups = sort { ncmp($a->{groupName}, $b->{groupName})} @sups;
    return \@sups;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;