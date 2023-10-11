package HGNC::DB::Accessor::GeneGroup::Genes::DistinctGenesInGroupAndSubgroupsCount;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has count => (
  isa => 'Int',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_count'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select count(DISTINCT h.gd_hgnc_id) as count
    from hierarchy_closure hc, pub_hgnc h, gene_has_family ghf, family_new f
    where hc.parent_fam_id = ?
    and hc.child_fam_id = f.id
    and f.id != ?
    and hc.child_fam_id = ghf.family_id
    and ghf.hgnc_id = h.gd_hgnc_id
    and h.gd_status = 'Approved'
  };
}

sub _build_count {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id, $self->id);
  my $count = 0;
  if (my $row = $sth->fetchrow_hashref){
    $count = $row->{count};
  }
  $sth->finish;
  return $count;
}

__PACKAGE__->meta->make_immutable;