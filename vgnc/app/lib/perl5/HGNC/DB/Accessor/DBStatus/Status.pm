package HGNC::DB::Accessor::DBStatus::Status;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::Report::DBStatus;
use namespace::autoclean;

has report => (
  is => 'ro',
  isa => 'Maybe[HGNC::Report::DBStatus]',
  lazy => 1,
  builder => '_build_report'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return 'show tables';
}

sub _build_report {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute();
  my @data = @{$sth->fetchall_arrayref({})};
  if(scalar @data){
    return HGNC::Report::DBStatus->new(
      db_result => $data[0]
    );
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;