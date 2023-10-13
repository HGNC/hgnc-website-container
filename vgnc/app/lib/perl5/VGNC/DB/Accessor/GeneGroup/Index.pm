package VGNC::DB::Accessor::GeneGroup::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Index';

with 'VGNC::DB::Accessor';

sub _build_all_genegroups {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @for_json;
  my ($cyp_root, $or_root);
  while (my $row = $sth->fetchrow_hashref){
    my $genegroup = {};
    $genegroup->{groupName} = fix_latin($row->{ggroup});
    $genegroup->{groupID} = $row->{group_id};
    $genegroup->{rootSymbol} = $row->{root_symbol};
    if ($genegroup->{groupName} eq 'Cytochrome P450s'){
      $cyp_root = $genegroup;
    } elsif ($genegroup->{groupName} eq  'Olfactory receptors') {
      $or_root = $genegroup
    } else {
      push @for_json, $genegroup;
    }
  }
  $sth->finish;
  
  @for_json = sort { ncmp($a->{groupName}, $b->{groupName})} @for_json;
  my $count = 0;
  my ($cyp_index, $or_index); 
  foreach (@for_json){
    if ($_->{groupName} eq 'Cytochrome P450 family 1'){
      $cyp_index = $count;
    } elsif ($_->{groupName} eq 'Olfactory receptor family 1'){
      $or_index = $count + 1;
    } 
    $count ++;
  }
  
  splice @for_json, $cyp_index, 0, $cyp_root;
  splice @for_json, $or_index, 0, $or_root;
  
  if(scalar @for_json){
    return \@for_json;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;