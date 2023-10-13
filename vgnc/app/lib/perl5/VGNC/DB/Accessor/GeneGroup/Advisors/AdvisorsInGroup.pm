package VGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup';


sub _build_sql {
  return q{
    select s.name, s.address, s.url
    from family_has_specialist fs, specialist s
    where fs.specialist_id = s.id
    and fs.family_id = ?
  };
};

with 'VGNC::DB::Accessor';

__PACKAGE__->meta->make_immutable;