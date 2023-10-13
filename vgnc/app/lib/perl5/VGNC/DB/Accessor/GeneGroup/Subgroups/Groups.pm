package VGNC::DB::Accessor::GeneGroup::Subgroups::Groups;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use Sort::Naturally qw(ncmp);
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Subgroups::Groups';

has group => (
  is => 'ro',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub _build_subgroups {
	my $self = shift;
	my @subs;
	
	foreach my $subfamily ($self->group->subfamilies){
		my $child = $subfamily->child_family;
		my $sub = {
      groupName => fix_latin($child->name),
      groupID   => $child->id,
      rootSymbol => $child->abbreviation
		};
		push @subs, $sub;
	}
	
	if(scalar @subs){
		my @subs = sort { ncmp($a->{groupName}, $b->{groupName})} @subs;
	  return \@subs;
	}
	return undef;
}

__PACKAGE__->meta->make_immutable;