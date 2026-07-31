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
}

use Test::More;
use lib 'app/lib/perl5';

use VGNC::DB::Accessor::Homologs::HgncHomologsByVgncId;

our $CURRENT_GENE;
our %HGNC_BY_ID;
our %HGNC_BY_SYMBOL;

{
  package T::FakeConnection;
  our @ISA = ('VGNC::DB::Connection');
  sub new { bless {}, shift }
  sub schema { return T::FakeSchema->new }

  package T::FakeSchema;
  sub new { bless {}, shift }
  sub resultset { return T::FakeResultset->new }

  package T::FakeResultset;
  sub new { bless {}, shift }
  sub search { return T::FakeSearch->new }

  package T::FakeSearch;
  sub new { bless {}, shift }
  sub first { return $main::CURRENT_GENE }

  package T::FakeGene;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub xrefs {
    my $self = shift;
    return T::FakeXrefs->new(ids => ($self->{xref_ids} || []));
  }
  sub gene_ortholog { return $_[0]->{gene_ortholog} }
  sub assigned_symbol { return $_[0]->{assigned_symbol} }

  package T::FakeXrefs;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub search_related {
    my $self = shift;
    return map { T::FakeXref->new(xref => $_) } @{ $self->{ids} };
  }

  package T::FakeXref;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub xref { return $_[0]->{xref} }

  package T::FakeGeneOrtholog;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub db_id_a { return $_[0]->{db_id_a} }

  package T::FakeHgncLookup;
  sub new {
    my ($class, %args) = @_;
    return bless \%args, $class;
  }
  sub hgnc_id { return $_[0]->{hgnc_id} }
  sub symbol { return $_[0]->{symbol} }
}

{
  no warnings 'redefine';

  *VGNC::DB::Accessor::Homologs::HgncById::new = sub {
    my ($class, %args) = @_;
    my $lookup = $main::HGNC_BY_ID{$args{id}} || {};
    return T::FakeHgncLookup->new(%{$lookup});
  };

  *VGNC::DB::Accessor::Homologs::HgncBySymbol::new = sub {
    my ($class, %args) = @_;
    my $lookup = $main::HGNC_BY_SYMBOL{$args{query_symbol}} || {};
    return T::FakeHgncLookup->new(%{$lookup});
  };
}

$CURRENT_GENE = T::FakeGene->new(
  xref_ids => ['1100'],
  assigned_symbol => 'CURATED_GENE',
);
%HGNC_BY_ID = (
  '1100' => {
    hgnc_id => 'HGNC:1100',
    symbol  => 'CURATED_GENE',
  },
);
%HGNC_BY_SYMBOL = (
  CURATED_GENE => {
    hgnc_id => 'HGNC:1100',
    symbol  => 'CURATED_GENE',
  },
);

my $curated = VGNC::DB::Accessor::Homologs::HgncHomologsByVgncId->new(
  vgnc_id => 'VGNC:1',
  db_connection => T::FakeConnection->new,
)->homologs;
is(scalar @{$curated}, 1, 'xref-derived homologs are returned without duplicates');

my $curated_source = $curated->[0]->can('source') ? $curated->[0]->source : undef;
is($curated_source, 'HGNC', 'xref-derived homologs are marked as HGNC curated');

$CURRENT_GENE = T::FakeGene->new(
  xref_ids => [],
  gene_ortholog => T::FakeGeneOrtholog->new(db_id_a => '2200'),
  assigned_symbol => 'SYMBOL_MATCH_ONLY',
);
%HGNC_BY_ID = (
  '2200' => {
    hgnc_id => 'HGNC:2200',
    symbol  => 'ORTHO_FROM_DB',
  },
);
%HGNC_BY_SYMBOL = (
  SYMBOL_MATCH_ONLY => {
    hgnc_id => 'HGNC:3300',
    symbol  => 'SYMBOL_MATCH_ONLY',
  },
);

my $fallback = VGNC::DB::Accessor::Homologs::HgncHomologsByVgncId->new(
  vgnc_id => 'VGNC:2',
  db_connection => T::FakeConnection->new,
)->homologs;
is(scalar @{$fallback}, 2, 'gene_ortholog and symbol fallback homologs are both returned when no curated xref exists');

my @fallback_sources = map { $_->can('source') ? $_->source : undef } @{$fallback};
is_deeply(
  \@fallback_sources,
  [ 'VGNC', 'VGNC' ],
  'non-xref homologs are marked as VGNC-derived',
);

done_testing;
