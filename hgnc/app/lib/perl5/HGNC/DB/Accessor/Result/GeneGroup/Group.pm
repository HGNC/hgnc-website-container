package HGNC::DB::Accessor::Result::GeneGroup::Group;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use namespace::autoclean;

has groupID => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has rootSymbol => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has groupName => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has comments => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has pubmedIDs => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has aliases => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has description => (
  is => 'ro',
  isa => 'Maybe[HashRef]'
);

has typicalGene => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has typicalUniProt => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has typicalGeneID => (
  is => 'ro',
  isa => 'Maybe[Int]'
);

has genes => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has subGroups => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has superGroups => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has recursiveGeneCount => (
  is => 'ro',
  isa => 'Maybe[Int]'
);

has advisors => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has resources => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

around 'BUILDARGS' => sub {
  my $orig = shift;
  my $class = shift;
  if (@_ == 1 && ref $_[0] eq 'HASH' && defined $_[0]->{id} && defined $_[0]->{name}){
    my $genegroup = {};
    my $row = $_[0];
    $genegroup->{groupID} = $row->{id};
    $genegroup->{rootSymbol} = $row->{abbreviation} if $row->{abbreviation};
    $genegroup->{groupName} = fix_latin($row->{name});
    $genegroup->{comments} = $row->{external_note} if $row->{external_note};
    $genegroup->{pubmedIDs} = $row->{pubmed_ids} if $row->{pubmed_ids};
    $genegroup->{aliases} = $row->{aliases} if $row->{aliases};
    if($row->{desc_comment}){
      $genegroup->{description} = {
        body => $row->{desc_comment}
      };
      $genegroup->{description}->{label} = $row->{desc_label} if $row->{desc_label};
      if ($row->{desc_source}){
        my ($source, $url) = split /\|/, $row->{desc_source};
        $genegroup->{description}->{source} = $source if $source;
        $genegroup->{description}->{sourceURL} = $url if $url;
      }
      $genegroup->{description}->{go} = $row->{desc_go} if $row->{desc_go};
    }
    $genegroup->{typicalGene} = $row->{typical_gene} if $row->{typical_gene};
    if ($row->{md_prot_id}){
      my @accs = split m/,[ ]?/, $row->{md_prot_id};
      $genegroup->{typicalUniProt} = $accs[0];
    }
    $genegroup->{typicalGeneID} = $row->{gd_hgnc_id} if $row->{gd_hgnc_id};
    
    $genegroup->{genes} = $row->{genes};
    $genegroup->{subGroups} = $row->{subGroups};
    $genegroup->{superGroups} = $row->{superGroups};
    $genegroup->{recursiveGeneCount} = $row->{recursiveGeneCount};
    $genegroup->{advisors} = $row->{advisors};
    $genegroup->{resources} = $row->{resources};
    return $class->$orig($genegroup);
  }
  else {
    return $class->$orig(@_);
  }
};

__PACKAGE__->meta->make_immutable;
1;