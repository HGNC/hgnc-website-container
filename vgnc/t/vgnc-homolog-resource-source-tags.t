use strict;
use warnings;

BEGIN {
  unless (eval { require DBIx::Class::TimeStamp; 1 }) {
    package DBIx::Class::TimeStamp;
    sub import { }
    1;

    package main;
    $INC{'DBIx/Class/TimeStamp.pm'} = 1;
  }

  unless (eval { require Sort::Naturally; 1 }) {
    package Sort::Naturally;
    use Exporter 'import';
    our @EXPORT = qw(ncmp);
    sub ncmp {
      my ($left, $right) = @_;
      return $left cmp $right;
    }
    1;

    package main;
    $INC{'Sort/Naturally.pm'} = 1;
  }
}

use Test::More;
use lib 'app/lib/perl5';

use VGNC::Report::Gene::ExternalResources::HomologResources;

{
  package T::FakeDbResult;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub get_column { return $_[0]->{$_[1]} }

  package T::FakeHgncHomolog;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub hgnc_id { return $_[0]->{hgnc_id} }
  sub symbol { return $_[0]->{symbol} }
  sub source { return $_[0]->{source} }

  package T::FakeHomologAccessor;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub homologs {
    return [
      T::FakeHgncHomolog->new(
        hgnc_id => 'HGNC:100',
        symbol  => 'AAA_CURATED',
        source  => 'HGNC',
      ),
      T::FakeHgncHomolog->new(
        hgnc_id => 'HGNC:200',
        symbol  => 'ZZZ_VGNC',
        source  => 'VGNC',
      ),
    ];
  }

  package T::FakeEmptyHomologAccessor;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub homologs { return [] }
}

{
  no warnings 'redefine';

  *VGNC::DB::Accessor::Homologs::VgncHomologsByVgncId::new = sub {
    return T::FakeEmptyHomologAccessor->new;
  };

  *VGNC::DB::Accessor::Homologs::HgncHomologsByVgncId::new = sub {
    return T::FakeHomologAccessor->new;
  };
}

my $resources = VGNC::Report::Gene::ExternalResources::HomologResources->new(
  db_result => T::FakeDbResult->new(vgnc_id => 'VGNC:1234'),
);

ok($resources->species, 'homolog resources were built');
is(scalar @{ $resources->species->[0] }, 2, 'human homolog list contains both entries');

my @sources = map { $_->source } @{ $resources->species->[0] };
is_deeply(
  \@sources,
  [ 'HGNC', 'VGNC' ],
  'homolog source tags preserve curated HGNC vs VGNC-derived origins',
);

done_testing;
