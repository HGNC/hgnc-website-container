package HGNC::Report::HCOP::ValidateInput;

use Moose;
use Modern::Perl '2010';
use Throwable::Error;
use namespace::autoclean;

has parameters => (
  is => 'rw',
  isa => 'HashRef',
  required => 1,
  trigger => \&check_parameters
);

has q => (
  is => 'rw',
  isa => 'Str',
  init_arg => undef,
  trigger => \&_validate_query_string
);

has q_type => (
  is => 'rw',
  isa => 'Str',
  init_arg => undef,
  trigger => \&_set_query_type
);

has query => (
  is => 'rw',
  isa => 'Str',
  init_arg => undef,
);

has q_tax_id => (
  is => 'rw',
  isa => 'Int',
  init_arg => undef,
);

has t_tax_ids => (
  is => 'rw',
  isa => 'ArrayRef',
  init_arg => undef
);

has warnings => (
  is      => 'rw',
  isa     => 'Maybe[HashRef]',
  init_arg  => undef,
);

has problematic_ids => (
  is      => 'rw',
  isa     => 'Maybe[HashRef]',
  init_arg  => undef,
);

#============================================================================================
# methods
#============================================================================================
sub check_parameters {
  my ($self, $params) = @_;
  my @errs;
  unless ($params->{q_tax_id} && $params->{q_tax_id} =~ m/^\d+$/){
    push @errs, 'q_tax_id not provided';
  }
  if ($params->{t_tax_ids} && ref $params->{t_tax_ids} eq 'ARRAY'){
    my $ele_count = 0;
    foreach my $tax (@{$params->{t_tax_ids}}){
      push @errs, qq{\$t_tax_ids[$ele_count] is not an int or is not 'all'' with value '$tax'} unless $tax =~ m/^(?:\d+)|all$/;
    }
  }
  else {
    push @errs, 't_tax_id not provided';
  }
  
  $self->q_tax_id($params->{q_tax_id});
  $self->t_tax_ids($params->{t_tax_ids});
  $self->_check_valid_species_pair(
    $self->q_tax_id,
    $self->t_tax_ids
  );
  eval {
    $self->q_type($params->{q_type});
    $self->q($params->{q}); 
  };
  if($@){
    push @errs, $@->message;
  }
  Throwable::Error->throw(join("<br/>", @errs)) if scalar @errs;
}

sub _set_query_type {
  my ($self, $query_type) = @_;

  my @types = qw(
    hgnc     symbol   egene  mgi
    name     ensembl  rgd    sgd
    xenbase  flybase  zfin   pombase
    wormbase vgnc     bgd    cgnc
  );
  
  if ( grep { $_ eq $query_type } @types ){   
    return $query_type;
  }
  Throwable::Error->throw('q_type not recognised'); 
}

sub _validate_query_string {
  my ($self, $query_string) = @_;
  my $query_species = $self->q_tax_id; 
  my $target_species = $self->t_tax_ids;
  my $query_type = $self->q_type;
  
  
  my %problematic_ids;
  my %query_type_lookup = (
    symbol  =>  ['Approved symbol(s)', [9606, 10090, 10116, 7955, 4932, 6239, 7227, 8364, 9031, 9598, 9544, 9913, 9796, 9615, 9685, 9823] ],
    name    =>  ['Approved name contains', [9606, 10090, 10116, 7955, 4932, 6239, 7227, 8364, 9031, 9598, 9544, 9913, 9796, 9615, 9685, 9823] ],
    hgnc    =>  ['HGNC ID(s)', [9606] ],
    egene   =>  ['NCBI Gene ID(s)', [4932, 6239, 7227, 7955, 9031, 9258, 9544, 9598, 9606, 9615, 9685, 9796, 9823, 9913, 10090, 10116, 13616, 28377, 8364] ],
    mgi     =>  ['MGI ID(s)', [10090] ],
    rgd     =>  ['RGD ID(s)', [10116] ],
    bgd     =>  ['BGD ID(s)', [9913] ],
    cgnc     =>  ['CGNC ID(s)', [9031] ],
    zfin    =>  ['ZFIN ID(s)', [7955] ],
    xenbase =>  ['Xenbase ID(s)', [8364] ],
    sgd     =>  ['SGD ID(s)', [4932] ],
    flybase =>  ['FlyBase ID(s)', [7227] ],           
    ensembl =>  ['Ensembl Gene ID(s)', ['All'] ],
    wormbase =>  ['WormBase ID(s)', [6239] ],
    pombase =>  ['PomBase ID(s)', [284812] ],
    vgnc    =>  ['VGNC ID(s)', [9598, 9544, 9913, 9796, 9615, 9685, 9823] ]                 
  );
  my $valid;
  # First check that match type supplied is valid for the specified query species
  my %species_alias_lookup = (
    9606   => 'Human',
    9598   => 'Chimp',
    9544   => 'Macaque',
    10090  => 'Mouse',
    10116  => 'Rat',
    9615   => 'Dog',
    9685   => 'Cat',
    9796   => 'Horse',
    9913   => 'cattle',
    9823   => 'Pig',
    13616  => 'Opossum',
    9258   => 'Platypus',
    9031   => 'Chicken',
    28377  => 'Anole lizard',
    8364   => 'Xenopus',
    7955   => 'Zebrafish',
    6239   => 'C.elegans',
    7227   => 'Fruitfly',
    4932   => 'S.cerevisiae',
    284812 => 'S.pombe'
  );
  
  foreach my $source (keys %query_type_lookup) { 
    next unless $query_type eq $source;
    my @valid_species = @{$query_type_lookup{$source}->[1]};
    next if $valid_species[0] eq 'All';
    
    if ( grep /^$query_species$/, @valid_species ) {
      next;
    }
    else {
      my $species_name = $species_alias_lookup{$query_species};
      my @valid_species_names;
      foreach my $sp (@valid_species){ push @valid_species_names, $species_alias_lookup{$sp}; }       
      my $valid_species_str = join "', '", @valid_species_names;

      my $error = sprintf(
        q{%s match type was selected but the query species selected '%s' is not valid for this match type. You must select '%s' as the query species to search with %s. }, 
        $query_type_lookup{$source}->[0], 
        $species_name, 
        $valid_species_str, 
        $query_type_lookup{$source}->[0] 
      );
      Throwable::Error->throw("q $error");
    }
  }  
   
  # Next check identifiers do not belong to a source that is not the one specified.

  my %query_type_regex_lookup = (
    'mgi'     => 'MGI:\d+\s*',
    'hgnc'    => 'HGNC:\d+\s*', 
    'rgd'     => 'RGD:\d+\s*',
    'sgd'     => 'SGD:\d+\s*',
    'cgnc'    => 'CGNC:\d+\s*',
    'bgd'     => 'BGD:\d+\s*',
    'zfin'    => 'ZFIN:\d+\s*',
    'xenbase' => 'XENBASE:\d+\s*',
    'wormbase' => 'WBGene\d+\s*',
    'pombase' => 'PomBase:\w+\s*',
    'vgnc'    => 'VGNC:\d+\s*' 
  ); 
  
  foreach my $query_type_key ( keys %query_type_regex_lookup ){
    next if $query_type_key eq $query_type;
    my $regex = $query_type_regex_lookup{$query_type_key};
    if ( $query_string =~/$regex/i ){
      my @problem_ids;
      while ( $query_string =~/$regex/ig ) {
        next if $query_type_key eq 'wormbase' && $query_type eq 'ensembl';
        push @problem_ids, $query_string;
        my $find = $query_string;
        $query_string =~ s/$find//;
      }
      if (@problem_ids){
        my $problem = sprintf(
          q{The following %s identifiers were supplied, but match type is '%s', not '%s'},
          $query_type_key,
          $query_type,
          $query_type_key
        );
        $problematic_ids{$problem} = \@problem_ids;
      }
    }  
  }

  $self->problematic_ids(\%problematic_ids);
  $query_string =~ s/MGI:|RGD:|HGNC:|SGD:|XENBASE:|ZFIN:|CGNC:|BGD:|PomBase://g;
  if ($query_type eq 'vgnc' && $query_string !~/VGNC:/){
    $query_string = "VGNC:" . $query_string;
  }
  $self->query($query_string);
  return $query_string; 
}

sub _check_valid_species_pair {
  my ($self, $query_species, $target_species) = @_;
  my $species_data = {
    1   => ['Human', 9606],
    2   => ['Chimp', 9598],
    3   => ['Macaque', 9544],
    4   => ['Mouse', 10090],
    5   => ['Rat', 10116],
    6   => ['Dog', 9615],
    7   => ['Cat', 9685],
    8   => ['Horse', 9796],
    9   => ['cattle', 9913],
    10   => ['Pig', 9823],
    11  => ['Opossum', 13616],
    12  => ['Platypus', 9258],
    13  => ['Chicken', 9031],
    14  => ['Anole lizard', 28377],
    15  => ['Xenopus', 8364],
    16  => ['Zebrafish', 7955],
    17  => ['C.elegans', 6239],
    18  => ['Fruitfly', 7227],
    19  => ['S.cerevisiae', 4932],
    20  => ['S.pombe', 284812],
  };

  my $valid_species = 0;
  $target_species->[0] = 'all' unless $target_species->[0];
  if ($query_species == 9606 && $target_species->[0] eq 'all'){
    $valid_species = 1;
  }
  else{
    if ($query_species == 9606){
      my %valid;
      foreach my $species (values %{$species_data} ){
        $valid{$species->[1]}  = $species->[0];
      }
      my @valid_sp = keys %valid;
      foreach my $target (@{$target_species}) {
        if ($target == 9606){
          $valid_species = 0;
          last;
        }
        if ( grep ( /^$target$/, @valid_sp ) ){
          $valid_species = 1;
        }
        else {
          $valid_species = 0;
          last;
        }
      }
    }
    else {
      $valid_species = 0;
      foreach my $species (values %{$species_data} ){
        if ($species->[1] == $query_species && $target_species->[0] == 9606 ){
          $valid_species = 1;
          last;
        }
      }
    }
  }
  
  if ($valid_species){
    $self->{q_tax_id} = $query_species,  
    $target_species = ['Any'] if $self->{t_tax_ids}->[0] eq 'all';   
    $self->{t_tax_ids} = $target_species;
  } else { # Default to Human vs. Any
    $self->_add_warning('Species', "Could not parse species pair, defaulting to Human vs. Any.");
    $target_species = ['Any'];
    $self->t_tax_ids($target_species);
    $self->q_tax_id(9606);
  }  
  return $valid_species;
}

sub _add_warning {
  my ($self, $warning_class, $message) = @_; 
  my $warnings = $self->warnings ? $self->warnings : {};
  $warnings->{$warning_class} = $message;
  $self->warnings($warnings);
}

__PACKAGE__->meta->make_immutable;
1;
