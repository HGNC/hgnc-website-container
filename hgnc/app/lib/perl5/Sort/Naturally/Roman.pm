package Sort::Naturally::Roman;

$VERSION = '1.0';
@EXPORT = ('rsort', 'rcmp');
require Exporter;
@ISA = ('Exporter');

use Sort::Naturally;
use Number::Convert::Roman;
use Data::Dumper;

sub rsort {
  my($cmp, $lc);
  my $has_subs = 0;
  if(@_ and ref($_[0]) eq 'ARRAY') {
    ($cmp,$lc) = @{shift @_} ;
    $has_subs = 1;
  }
  return @_ unless @_ > 1 or wantarray; # be clever
  my $c = Number::Convert::Roman->new;
  my @to_sort = @_;
  my %convert;
  foreach my $element (@to_sort){
    (my $new_el = $element) =~ s/\b([IVXLCDM]{1,})\b/$c->arabic(uc $1)/ieg;
    $convert{$new_el} = $element;
  }
  my @arabic_sorted;
  if($has_subs) {
    @arabic_sorted = nsort([$cmp, $lc], keys %convert);
  }
  else {
    @arabic_sorted = nsort keys %convert;
  }
  my @roman = map {$convert{$_}} @arabic_sorted;
  return @roman;
}

sub rcmp {
  my($cmp, $lc);
  my $has_subs = 0;
  if(@_ and ref($_[0]) eq 'ARRAY'){
    ($cmp,$lc) = @{shift @_};
  }
  my $c = Number::Convert::Roman->new;
  my @to_sort = @_;
  my @new_to_sort;
  foreach my $element (@to_sort){
    $element =~ s/\b([IVXLCDM]{1,})\b/$c->arabic(uc $1)/ieg;
    push @new_to_sort, $element;
  }
  return ncmp([$cmp, $lc], @new_to_sort); 
}

1;
