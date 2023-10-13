package VGNC::DB::Accessor::GeneGroup::Group;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use VGNC::DB::Accessor::Result::GeneGroup::Group;
use VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;
use VGNC::DB::Accessor::GeneGroup::Subgroups::Groups;
use VGNC::DB::Accessor::GeneGroup::Supergroups::Groups;
use VGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount;
use VGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup;
use VGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup;

extends 'HGNC::DB::Accessor::GeneGroup::Group';

has group => (
  isa => 'Maybe[HGNC::DB::Accessor::Result::GeneGroup::Group]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_group'
);

with 'VGNC::DB::Accessor';

sub _build_group {
  my $self = shift;
  my $genegroup;
	my $row = { groupID => $self->id };
	
	my $schema = $self->db_connection->schema;
	my $group = $schema->resultset('GeneFamily')->search({
		'me.id' => $self->id
	}, {
		prefetch => [
			{'family_genes' => {
					'gene' => [
						'gene_status',
						{'gene_locus_type' => 'locus_type'},
						{'prev_symbols' => 'alt_symbol'},
						{'alias_symbols' => 'alt_symbol'},
						{'locations' => {'location' => 'chr'}},
						{'gene_species' => 'species'}
					]
				} 
			},
			{'subfamilies' => 'child_family'},
			{'superfamilies' => 'parent_family'}
		]
	})->first;
	
	if ($group) {	
    
    $row->{id} = $group->id;
    
    $row->{abbreviation} = $group->abbreviation;
    
    $row->{name} = $group->name;
    
    $row->{desc_label} = $group->desc_label;
    
    $row->{desc_comment} = $group->desc_comment;
    
    $row->{desc_source} = $group->desc_source;
    
		$row->{groupName} = $group->name;
    		
    $row->{genes} = VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup->new(
      id            => $self->id
    )->genes;

		$row->{subGroups} = VGNC::DB::Accessor::GeneGroup::Subgroups::Groups->new(
      id            => $self->id,
      group         => $group
    )->subgroups;

    $row->{superGroups} = VGNC::DB::Accessor::GeneGroup::Supergroups::Groups->new(
      id            => $self->id,
      group         => $group
    )->supergroups;
    
    $row->{recursiveGeneCount} = VGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->count;
        
    $row->{advisors} = VGNC::DB::Accessor::GeneGroup::Advisors::AdvisorsInGroup->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->advisors;
    
    $row->{resources} = VGNC::DB::Accessor::GeneGroup::Resources::ResourcesInGroup->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->resources;
		
	
    if ($group->typical_gene) {
      my $sub_group_ids = [];
      push @{$sub_group_ids}, $self->id;
      
      my $sql = "select DISTINCT `child_fam_id` as id
        from hierarchy_closure hc, genefam g, gene_has_family ghf, family_new f, gene_status gs
        where hc.parent_fam_id = ?
        and hc.child_fam_id = f.id
        and f.id != ?
        and hc.child_fam_id = ghf.family_id
        and ghf.genefam_id = g.genefam_id
        and gs.id = g.status_id
        and gs.display = 'Approved'";
        
      my $sth = $self->db_connection->dbh->prepare($sql);
      $sth->execute($self->id, $self->id);
      while (my $id_row = $sth->fetchrow_hashref){
        push @{$sub_group_ids}, $id_row->{id};
      }
      $sth->finish;

      my $gene = $schema->resultset('GeneHasFamily')->search({
        'me.family_id' => { -in => $sub_group_ids },
        'gene.assigned_id' => $group->typical_gene,
        'external_db.db_name' => 'uniprot_protein'
      },{
        prefetch => { 'gene' => [
          {'xrefs' => { 'xref' => 'external_db' }},
          { 'gene_species' => 'species'}
        ]}
      })->first;
      
      
      my @pubs = $schema->resultset('FamilyXref')->search({
        family_id => $self->id,
        'external_db.db_name' => 'pubmed'
      },{
        prefetch => { xref => 'external_db'}
      })->all;

      if (scalar @pubs > 0){
        my @pubmed;
        foreach my $fam_xref (@pubs) {
          push @pubmed, $fam_xref->xref->xref;
        } 
        $row->{pubmedIDs} = join ',', @pubmed;
      }
      
      if ($gene){ 
        $row->{typical_gene} = $gene->gene->assigned_symbol;
        $row->{typical_gene_species} = $gene->gene->gene_species->species->display_name;
        my$prot_xref = $gene->gene->xrefs->first->xref->xref; 
        if ($prot_xref){
          $row->{md_prot_id} = $prot_xref;
          $row->{gd_hgnc_id} = $group->typical_gene;
        }
      }
    }
    
  	$genegroup = VGNC::DB::Accessor::Result::GeneGroup::Group->new($row);
	}
	
	
	return $genegroup;
}

__PACKAGE__->meta->make_immutable;