package HGNC::Report::HCOP::Predictions;

use Modern::Perl '2010';
use Moose;
use HGNC::Report::HCOP::Prediction;

use namespace::autoclean;

has s_cerevisiae => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has s_pombe => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has c_elegans => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has drosophila => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has zebrafish => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has chicken => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has platypus => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has macaque => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has chimp => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has human => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has dog => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has cat => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has horse => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has pig => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has cattle => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has mouse => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has rat => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has opossum => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has anole_lizard => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has xenopus => (
  is  => 'ro',
  isa => 'Maybe[ArrayRef]'
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

around BUILDARGS => sub {
  my $orig  = shift;
  my $class = shift;
  my %params = @_;

  return $class->$orig() unless $params{suffix} && $params{db_results};
  


  my %obj_values = (
    s_cerevisiae => [],
    s_pombe      => [],
    c_elegans    => [],
    drosophila   => [],
    zebrafish    => [],
    chicken      => [],
    platypus     => [],
    macaque      => [],
    chimp        => [],
    human        => [],
    dog          => [],
    cat          => [],
    horse        => [],
    pig          => [],
    cattle       => [],
    mouse        => [],
    rat          => [],
    opossum      => [],
    anole_lizard => [],
    xenopus      => []
  );

  my %dispatch = (
    4932   => sub{ push @{$obj_values{s_cerevisiae}}, shift; },
    284812 => sub{ push @{$obj_values{s_pombe}},      shift; },
    6239   => sub{ push @{$obj_values{c_elegans}},    shift; },
    7227   => sub{ push @{$obj_values{drosophila}},   shift; },
    7955   => sub{ push @{$obj_values{zebrafish}},    shift; },
    9031   => sub{ push @{$obj_values{chicken}},      shift; },
    9258   => sub{ push @{$obj_values{platypus}},     shift; },
    9544   => sub{ push @{$obj_values{macaque}},      shift; },
    9598   => sub{ push @{$obj_values{chimp}},        shift; },
    9606   => sub{ push @{$obj_values{human}},        shift; },
    96151  => sub{ push @{$obj_values{dog}},          shift; },
    9615   => sub{ push @{$obj_values{dog}},          shift; },
    9685   => sub{ push @{$obj_values{cat}},          shift; },
    9796   => sub{ push @{$obj_values{horse}},        shift; },
    9823   => sub{ push @{$obj_values{pig}},          shift; },
    9913   => sub{ push @{$obj_values{cattle}},       shift; },
    10090  => sub{ push @{$obj_values{mouse}},        shift; },
    10116  => sub{ push @{$obj_values{rat}},          shift; },
    13616  => sub{ push @{$obj_values{opossum}},      shift; },
    28377  => sub{ push @{$obj_values{anole_lizard}}, shift; },
    8364   => sub{ push @{$obj_values{xenopus}},      shift; }
  );

  my $suffix = $params{suffix} eq 'a' ? 'b' : 'a';

  foreach my $predict (@{$params{db_results}}){
    if($predict->{'support'} && $predict->{'support'} ne 'NCBI'){
      $dispatch{$predict->{"taxon_$suffix"}}->(HGNC::Report::HCOP::Prediction->new(
        db_result => $predict,
        suffix => $params{suffix}
      ));
    }
  }
  
  foreach my $key (keys %obj_values){
    delete $obj_values{$key} unless scalar @{$obj_values{$key}};
  }
  
  return $class->$orig(%obj_values);
};


sub BUILD {
  my $self = shift;
}

__PACKAGE__->meta->make_immutable;
1;