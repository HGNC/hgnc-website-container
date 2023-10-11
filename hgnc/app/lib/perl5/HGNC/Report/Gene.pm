package HGNC::Report::Gene;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::Gene::ExternalResources;
use namespace::autoclean;

has db_result => (
  is       => 'ro',
  isa      => 'HashRef',
  required => 1
);

has hgnc_id => (
  is  => 'ro',
  isa => 'Str'
);

has symbol => (
  is  => 'ro',
  isa => 'Str'
);

has hcop_symbol => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has name => (
  is  => 'ro',
  isa => 'Str'
);

has status => (
  is  => 'ro',
  isa => 'Str'
);

has prev_symbols => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has prev_names => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has alias_symbols => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has alias_names => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has chromosome_location => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has locus_group => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has locus_type => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has date_approved => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has date_modified => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has date_name_changed => (
  is  => 'ro',
  isa => 'Maybe[Str]'
);

has groups => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has comments => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has ambiguous => (
  is      => 'ro',
  isa     => 'Bool',
  default => 0
);

has placeholder => (
  is      => 'ro',
  isa     => 'Bool',
  default => 0
);

has external_resources => (
  is  => 'ro',
  isa => 'Maybe[HGNC::Report::Gene::ExternalResources]'
);

has stable_symbol => (
  is      => 'ro',
  isa     => 'Bool',
  default => 0
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  return {%this};
}

sub _split_by_comma {
  my $to_split = shift;
  if ($to_split) {
    return [ split( m/,\s+/, $to_split ) ];
  }
  return undef;
}

sub _split_by_pipe {
  my $to_split = shift;
  if ($to_split) {
    return [ split( m/\|/, $to_split ) ];
  }
  return undef;
}

sub _split_by_quotes {
  my $to_split = shift;
  if ($to_split) {
    my @names = $to_split =~ m/"(.+?)"/g;
    return \@names;
  }
  return undef;
}

sub BUILD {
  my $self = shift;

  foreach my $key (qw(prev_symbols alias_symbols)) {
    $self->{$key} = _split_by_comma( $self->db_result->{$key} )
      if $self->db_result->{$key};
  }
  foreach my $key (qw(prev_names alias_names)) {
    $self->{$key} = _split_by_quotes( $self->db_result->{$key} )
      if $self->db_result->{$key};
  }
  foreach my $key (
    qw(locus_group status locus_type date_approved date_name_changed date_modified name chromosome_location)
  )
  {
    $self->{$key} = $self->db_result->{$key} if $self->db_result->{$key};
  }

  foreach my $key (
    qw(stable_symbol ambiguous)
  ) {
    $self->{$key} = int($self->db_result->{$key}) if $self->db_result->{$key};
  }

  $self->{hgnc_id} = 'HGNC:' . $self->db_result->{hgnc_id}
    if $self->db_result->{hgnc_id};

  if ( $self->db_result->{symbol} ) {
    $self->{symbol} = $self->db_result->{symbol};
    if ( ($self->{symbol} =~ m/^KIAA\d+/
      || $self->{symbol} =~ m/^C[0-9XY]{1,2}orf/
      || $self->{symbol} =~ m/^FAM/) 
      && $self->{locus_group} eq 'protein-coding gene'
    )
    {
      $self->{placeholder} = 1;
    }
  }

  if ( $self->db_result->{group_ids} ) {
    my $ids   = _split_by_pipe( $self->db_result->{group_ids} );
    my $names = _split_by_pipe( $self->db_result->{group_names} );
    my @groups;
    for ( my $i = 0 ; $i < scalar @$ids ; $i++ ) {
      push @groups,
        {
        id   => $ids->[$i],
        name => $names->[$i]
        };
    }
    $self->{groups} = \@groups;
  }

  if ( $self->db_result->{comments} ) {
    my $comments = _split_by_pipe( $self->db_result->{comments} );
    $self->{comments} = $comments;
  }

  if ( $self->db_result->{locus_type}
    && $self->db_result->{locus_type} !~ m/RNA|pseudogene/ )
  {
    $self->{hcop_symbol} = $self->db_result->{symbol};
  }

  $self->{external_resources} =
    HGNC::Report::Gene::ExternalResources->new( db_result => $self->db_result );

}

__PACKAGE__->meta->make_immutable;

1;
