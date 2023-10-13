package HGNC::Report::Gene::ExternalResources::HomologResources;

use Modern::Perl '2010';
use Moose;
use HGNC::DB::Accessor::Homologs::RodentById;
use HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId;
use HGNC::Report::Gene::ExternalResource::HomologResource;
use namespace::autoclean;
use Sort::Naturally;

has db_result => (
  is  => 'ro',
  isa => 'HashRef',
  required => 1
);

has species => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  if(scalar keys %this){
    return { %this };  
  }
  return undef;
}

sub BUILD {
  my $self = shift;
  my @species;
  if(
    $self->db_result->{"curated_mgd_ids"} ||
    $self->db_result->{"derived_mgd_ids"} ||
    $self->db_result->{"derived_rgd_ids"}
  ){
    
    my (@mgds, @rgds, @vgnc);
    if($self->db_result->{curated_mgd_ids}){
      my @cur_mgd_ids = split m/,\s?/, $self->db_result->{curated_mgd_ids};
      foreach my $mgd_id (@cur_mgd_ids){
        
        my $homolog = HGNC::DB::Accessor::Homologs::RodentById->new('id' => $mgd_id);
        if($homolog->symbol){
          push @mgds, HGNC::Report::Gene::ExternalResource::HomologResource->new(
            species => 'Mus musculus',
            id      => $mgd_id,
            url     => "http://www.informatics.jax.org/marker/$mgd_id",
            symbol  => $homolog->symbol,
            type    => 'MGD',
            source  => 'HGNC'
          );
        }
      }
    }
    elsif($self->db_result->{derived_mgd_ids}){
      my @der_mgd_ids = split m/,\s?/, $self->db_result->{derived_mgd_ids};
      foreach my $mgd_id (@der_mgd_ids){
        my $homolog = HGNC::DB::Accessor::Homologs::RodentById->new('id' => $mgd_id);
        if($homolog->symbol){
          push @mgds, HGNC::Report::Gene::ExternalResource::HomologResource->new(
            species => 'Mus musculus',
            id     => $mgd_id,
            url    => "http://www.informatics.jax.org/marker/$mgd_id",
            symbol => $homolog->symbol,
            type   => 'MGD', 
            source => 'MGD'
          );
        }
      }
    }
    if (scalar @mgds){
      my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @mgds;
      push @species, \@s;
    }

    if($self->db_result->{derived_rgd_ids}){
      my @der_rgd_ids = split m/,\s?/, $self->db_result->{derived_rgd_ids};
      foreach my $rgd_id (@der_rgd_ids){
        my $homolog = HGNC::DB::Accessor::Homologs::RodentById->new('id' => $rgd_id);
        if($homolog->symbol){
          push @rgds, HGNC::Report::Gene::ExternalResource::HomologResource->new(
            species => 'Rattus norvegicus',
            id     => $rgd_id,
            url    => "http://rgd.mcw.edu/rgdweb/report/gene/main.html?id=$rgd_id",
            symbol => $homolog->symbol,
            type   => 'RGD',
            source => 'RGD'
          );
        }
      }
    }
    if (scalar @rgds){
      my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @rgds;
      push @species, \@s;
    }
    
    my $homologs = HGNC::DB::Accessor::Homologs::VgncHomologsByHgncId->new('hgnc_id' => sprintf('HGNC:%d', $self->db_result->{hgnc_id}));
    
    if($homologs->homologs){
      my %species;
      foreach my $orth (@{$homologs->homologs}){
        my $species = ucfirst $orth->species;
        $species{$species} = [] unless($species{$species});
        my $u = sprintf 'http://vertebrate.genenames.org/data/gene-symbol-report/#!/vgnc_id/%s', $orth->vgnc_id;
        push @{$species{$species}}, HGNC::Report::Gene::ExternalResource::HomologResource->new(
          species => $species,
          id      => $orth->vgnc_id,
          url     => $u,
          symbol  => $orth->symbol,
          type    => 'VGNC',
          source  => 'VGNC'
        );
      }
      foreach my $sp (keys %species){
        my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @{$species{$sp}};
        push @species, \@s;
      }
    }

    my @species = sort { ncmp($a->[0]->{species}, $b->[0]->{species})} @species;

    $self->{species} = \@species if scalar @species;
  }
}

__PACKAGE__->meta->make_immutable;
1;