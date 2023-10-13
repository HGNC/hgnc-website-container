package VGNC::DB::Accessor::GeneGroup::Advisors::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Advisors::Index';

with 'VGNC::DB::Accessor';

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
       WHERE f.id =  fhs.family_id
         AND fhs.specialist_id = s.id
    ORDER BY group_name, name
  };
};

__PACKAGE__->meta->make_immutable;