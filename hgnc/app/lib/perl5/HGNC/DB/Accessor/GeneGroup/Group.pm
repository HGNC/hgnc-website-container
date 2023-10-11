package HGNC::DB::Accessor::GeneGroup::Group;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::DB::Accessor::Result::GeneGroup::Group;
use HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;
use HGNC::DB::Accessor::GeneGroup::Subgroups::Groups;
use HGNC::DB::Accessor::GeneGroup::Supergroups::Groups;
use HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount;
use HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup;
use HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has group => (
  isa => 'Maybe[HGNC::DB::Accessor::Result::GeneGroup::Group]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_group'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    SELECT  f.id,
            f.abbreviation,
            f.name,
            f.external_note,
            f.pubmed_ids,
            f.desc_comment,
            f.desc_label,
            f.desc_source,
            f.desc_go,
            f.typical_gene,
            h.md_prot_id,
            h.gd_hgnc_id,
            group_concat(CONCAT("""", fa.alias, """" ) separator ', ') as aliases
    FROM family_new f
    LEFT OUTER JOIN pub_hgnc h ON (f.typical_gene = h.gd_app_sym)
    LEFT OUTER JOIN family_alias fa ON (fa.family_id = f.id)
    WHERE f.id = ?
    GROUP BY f.id,
             f.abbreviation,
             f.name,
             f.external_note,
             f.pubmed_ids,
             f.desc_comment,
             f.desc_label,
             f.desc_source,
             f.desc_go,
             f.typical_gene,
             h.md_prot_id,
             h.gd_hgnc_id
  };
}

sub _build_group {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my $genegroup;
  if (my $row = $sth->fetchrow_hashref){

    $row->{genes} = HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->genes;
   
    $row->{subGroups} = HGNC::DB::Accessor::GeneGroup::Subgroups::Groups->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->subgroups;
    
    $row->{superGroups} = HGNC::DB::Accessor::GeneGroup::Supergroups::Groups->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->supergroups;
    
    $row->{recursiveGeneCount} = HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->count;

    $row->{advisors} = HGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->advisors;

    $row->{resources} = HGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->resources;
    
    $genegroup = HGNC::DB::Accessor::Result::GeneGroup::Group->new($row);
  }
  $sth->finish;
  return $genegroup;
}

__PACKAGE__->meta->make_immutable;