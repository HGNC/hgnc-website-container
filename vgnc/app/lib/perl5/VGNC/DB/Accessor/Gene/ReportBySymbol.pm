package VGNC::DB::Accessor::Gene::ReportBySymbol;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::Report::Gene;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::Gene::ReportBySymbol';

with 'VGNC::DB::Accessor';


__PACKAGE__->meta->make_immutable;