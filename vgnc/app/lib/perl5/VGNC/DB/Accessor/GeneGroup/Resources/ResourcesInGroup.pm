package VGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup';

with 'VGNC::DB::Accessor';

sub _build_sql {
  return q{
    select r.name, r.url
    from family_has_resource fhr, external_resource r
    where fhr.ext_id = r.id
    and fhr.family_id = ?
  };
};

__PACKAGE__->meta->make_immutable;