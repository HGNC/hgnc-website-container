package HGNC::DB::Accessor::Gene::CustomDownload;

use Modern::Perl '2010';
use Moose;
use experimental 'switch';
use namespace::autoclean;

has attrs => (
  is => 'ro',
  isa => 'ArrayRef',
  required => 1
);

has chrs => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
  default => undef
);

has where => (
  is => 'ro',
  isa => 'Maybe[Str]',
  default => undef
);

has order => (
  is => 'ro',
  isa => 'Maybe[Str]',
  default => undef
);

has prefix => (
  is => 'ro',
  isa => 'Maybe[Bool]',
  default => undef
);

has limit => (
  is => 'ro',
  isa => 'Maybe[Int]',
  default => undef
);

has statuses => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
  default => undef
);

has data => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
  init_arg => undef,
  lazy => 1,
  builder => '_build_data'
);

with 'HGNC::DB::Accessor';

sub _build_data {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @data;
  while(my $row = $sth->fetchrow_hashref){
    push @data, $row;
  }
  $sth->finish;
  return \@data;
}

sub _build_sql {
    my $self = shift;
    my $sql = sprintf 'SELECT %s FROM pub_hgnc',  join(', ', @{$self->attrs});
    if ($self->prefix) {
      $sql =~ s/gd_hgnc_id/CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id/g;
    }
    $sql =~ s/md_agr/CONCAT('HGNC:', md_agr) AS md_agr/g;


    if($sql =~ m/family\./){
      $sql =~ s/family\.id/family.fid AS 'family.id'/g;
      $sql =~ s/family\.name/family.name AS 'family.name'/g;
      $sql .= q{ left outer join (
        select ghf.hgnc_id,
              group_concat(family_new.id SEPARATOR '|') AS 'fid',
              group_concat(family_new.name SEPARATOR '|') AS 'name'
        from family_new, gene_has_family ghf
        where family_new.id = ghf.family_id
        group by ghf.hgnc_id
      ) family on family.hgnc_id = pub_hgnc.gd_hgnc_id};
    }

    if($sql =~ m/mane_select\./){
      $sql =~ s/mane_select\.ensembl_nuc_acc/mane_select.ensembl_nuc_acc AS 'mane_select.ensembl_nuc_acc'/g;
      $sql =~ s/mane_select\.refseq_nuc_acc/mane_select.refseq_nuc_acc AS 'mane_select.refseq_nuc_acc'/g;
      $sql .= q{ left outer join (
        select mane.hgnc_id,
              group_concat(mane.ensembl_nuc_acc SEPARATOR '|') AS 'ensembl_nuc_acc',
              group_concat(mane.refseq_nuc_acc SEPARATOR '|') AS 'refseq_nuc_acc'
        from mane
        where mane.mane_status = 'MANE Select'
        group by mane.hgnc_id
      ) mane_select on mane_select.hgnc_id = pub_hgnc.gd_hgnc_id};
    }
    
    

    my $where_used = 0;
    my $use_and = 0;

    # Chromosome
    if (scalar @{$self->chrs}) {
      my @chr_sql;
      foreach my $chr (@{$self->chrs}) {
        given($chr){
          when (m/^XandY/) { push @chr_sql, "LIKE 'X%Y%'"; }
          when (m/^mito/)  { push @chr_sql, q(= 'mitochondria'); }
          when (m/^res/)   { push @chr_sql, q(= 'reserved'); }
          when (m/(X|Y)/i) { push @chr_sql, "LIKE '%$1\%'"; }
          when ([1..2])    { push @chr_sql, qq(REGEXP '^$chr([^0-9|\$])'); }
          when ([3..22])   { push @chr_sql, "LIKE '$chr\%'";}
        }
      }

      unless ($where_used) {
        $sql .= ' WHERE ';
        $where_used = 1;
      }
      $sql .= ' (gd_pub_chrom_map ' . join(' OR gd_pub_chrom_map ', @chr_sql) . ')';
      $use_and = 1;
    }
    
    # Parse status
    if(scalar @{$self->statuses}){
      my @status = @{$self->statuses};
      my $num_statuses = scalar @status;
      if (@status && $num_statuses != 2) {
        unless ($where_used) {
          $sql .= ' WHERE ';
          $where_used = 1;
        }
        if ($use_and) {
          $sql .= ' AND ';
        }
        $sql .= q{(gd_status = '} . join(q{' OR gd_status = '}, @status);
        if ($sql =~ /Entry Withdrawn/) {
          $sql .= q{' OR gd_status = 'Symbol Withdrawn')};
        }
        else {
          $sql .= q{')};
        }
        $use_and = 1;
      }
    }

    # The WHERE clause
    # yes this is a target for an SQL injection attack however the
    # public webserver client is only allowed to execute SELECT statements.
    if ($self->where && $self->where =~ /(.+)/s) {
      my $where = $1;

      # safety net if they type in WHERE at the start
      $where =~ s/^\s*WHERE//i;
      $where =~ s/\r|\n/ /g;

      # remove HGNC: prefix
      $where =~ s/\bHGNC:(\d+)/$1/gi;
      unless ($where_used) {
        $sql .= ' WHERE ';
        $where_used = 1;
      }
      if ($use_and) {
        $sql .= ' AND ';
      }
      $sql .= " $where ";
      $use_and= 1;
    }
    # MySQL does not support ILIKE so to make old URL's backwards compatible
    $sql =~ s{ ILIKE }{ LIKE }g;

    ####################################################################
    # Adding ORDER BY                                                  #
    ####################################################################
    if ($self->order && $self->order =~ /([\w_]+)/) {
      $sql .= " ORDER BY $1 ";
    }

    ####################################################################
    # Adding LIMIT                                                     #
    ####################################################################

    if ($self->limit && $self->limit =~ /(\d+)/) {
      $sql .= " LIMIT $1";
    }
    return $sql;
  }

__PACKAGE__->meta->make_immutable;