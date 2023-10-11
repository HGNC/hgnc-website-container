package HGNC::Solr::Doc::Search;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose;
use experimental 'switch';
use HGNC::Exception::IncompleteParameters;
use namespace::autoclean;

has display => (
  isa => 'Maybe[ArrayRef]',
  is  => 'rw'
);

has url => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

has title => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

has type => (
  isa => 'Str',
  is  => 'rw',
);

has gene_name => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

has gene_symbol => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

sub TO_JSON { return { %{ shift() } }; }

around BUILDARGS => sub {
  my $orig  = shift;
  my $class = shift;
  my ($doc, $hl) = @_;

  unless (exists $doc->{uuid}){
    my $msg = 'Parameters missing: $doc';
    HGNC::Exception::IncompleteParameters->throw({
      message => $msg,
    });
  }

  unless (defined $hl){
    my $msg = 'Parameters missing: $hl';
    HGNC::Exception::IncompleteParameters->throw({
      message => $msg,
    });
  }

  my %args;
  my $uuid = $doc->{uuid};
  $args{type} = $doc->{document_type};
  if ($doc->{document_type} eq 'gene'){
    $args{gene_symbol} = $doc->{gene_symbol_string};
    $args{gene_name} = $doc->{gene_name_string};
    $args{url} = sprintf '/data/gene-symbol-report/#!/hgnc_id/%s', $doc->{hgnc_id}->[0];
    $args{display} = [
      {
        label => 'Page type',
        value => 'Gene'
      },
      {
        label => 'HGNC ID',
        value => $doc->{hgnc_id}->[0],
      },
      {
        label => 'Locus type',
        value => ucfirst($doc->{locus_type})
      },
      {
        label => 'Status',
        value => $doc->{status}
      }
    ];
  }
  elsif($doc->{document_type} eq 'group'){
    $args{title} = $doc->{group_name_string};
    $args{url} = sprintf '/data/genegroup/#!/group/%d', $doc->{group_id};
    $args{display} = [
      {
        label => 'Page type',
        value => 'Group'
      },
      {
        label => 'HGNC Group ID',
        value => $doc->{group_id}
      }
    ];
  }
  else {
    $args{title} = $doc->{page_title_string};
    $args{url} = $doc->{page_url};
    $args{display} = [
      {
        label => 'Page type',
        value => 'Other'
      },
      {
        label => 'URL',
        value => $doc->{page_url}
      }
    ];
  }

  if (keys %{$hl->{$uuid}}){
    my %highlights;
    KEY: foreach my $key (keys %{$hl->{$uuid}}){
      my @new_vals = ();
      VAL: foreach my $val (@{$hl->{$uuid}->{$key}}){
        push @new_vals, $val if $val =~ m/<b>/;
      }
      if(scalar @new_vals == 0){
        next KEY;
      }
      $hl->{$uuid}->{$key} = \@new_vals;
      given($key){
        when ('agr'){
          $highlights{'Alliance of Genome Resources'} = $hl->{$uuid}->{$key};
        }
        when ('mane_select'){
          $highlights{'MANE Select'} = $hl->{$uuid}->{$key};
        }
        when ('document_type'){
          $highlights{'Page type'} = $hl->{$uuid}->{$key};
        }
        when ('root_symbol'){
          $highlights{'Root symbol'} = $hl->{$uuid}->{$key};
        }
        when (m/^alias_group_name/){
          unless($highlights{'Alias group name'}){
            $highlights{'Alias group name'} = $hl->{$uuid}->{$key};
          }
        }
        when ('group_id'){
          $highlights{'Group ID'} = $hl->{$uuid}->{$key};
        }
        when (m/^group_name/){
          $highlights{'Group name'} = $hl->{$uuid}->{$key};
        }
        when (m/^alias_gene_name/){
          unless($highlights{'Alias gene name'}){
            $highlights{'Alias gene name'} = $hl->{$uuid}->{$key};
          }
        }
        when (m/^alias_gene_symbol/){
          unless($highlights{'Alias gene symbol'}){
            $highlights{'Alias gene symbol'} = $hl->{$uuid}->{$key};
          }
        }
        when (m/^gene_name/){
          unless($highlights{'Gene name'}){
            $highlights{'Gene name'} = $hl->{$uuid}->{$key};
          }
        }
        when (m/^prev_gene_name/){
          unless($highlights{'Previous gene name'}){
            $highlights{'Previous gene name'} = $hl->{$uuid}->{$key};
          }
        }
        when (m/^prev_gene_symbol/){
          unless($highlights{'Previous gene symbol'}){
            $highlights{'Previous gene symbol'} = $hl->{$uuid}->{$key};
          }
        }
        when (m/^gene_symbol/){
          unless($highlights{'Gene symbol'}){
            $highlights{'Gene symbol'} = $hl->{$uuid}->{$key};
          }
        }
        when ('hgnc_id'){
          $highlights{'HGNC ID'} = $hl->{$uuid}->{$key};
        }
        when ('ccds_id'){
          $highlights{'CCDS ID'} = $hl->{$uuid}->{$key};
        }
        when ('ena'){
          $highlights{'ENA, GenBank, DDJB accession'} = $hl->{$uuid}->{$key};
        }
        when ('ensembl_gene_id'){
          $highlights{'Ensembl gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('vega_id'){
          $highlights{'VEGA gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('ncbi_gene_id'){
          $highlights{'NCBI gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('locus_group'){
          $highlights{'Locus group'} = $hl->{$uuid}->{$key};
        }
        when ('locus_type'){
          $highlights{'Locus type'} = $hl->{$uuid}->{$key};
        }
        when ('mgd_id'){
          $highlights{'MGD ID'} = $hl->{$uuid}->{$key};
        }
        when ('omim_id'){
          $highlights{'OMIM ID'} = $hl->{$uuid}->{$key};
        }
        when ('refseq_accession'){
          $highlights{'RefSeq accession'} = $hl->{$uuid}->{$key};
        }
        when ('rgd_id'){
          $highlights{'RGD ID'} = $hl->{$uuid}->{$key};
        }
        when ('rna_central_id'){
          $highlights{'RNA central ID'} = $hl->{$uuid}->{$key};
        }
        when ('status'){
          $highlights{'Symbol status'} = $hl->{$uuid}->{$key};
        }
        when ('ucsc_id'){
          $highlights{'UCSC ID'} = $hl->{$uuid}->{$key};
        }
        when ('uniprot_id'){
          $highlights{'UniProt Accession'} = $hl->{$uuid}->{$key};
        }
        when ('page_url'){
          $highlights{'URL'} = $hl->{$uuid}->{$key};
        }
        when (m/^page_content/){
          my $conts = $hl->{$uuid}->{$key};
          for (my $i=0; $i<scalar @{$hl->{$uuid}->{$key}}; $i++){
            my $cont = shift @{$hl->{$uuid}->{$key}};
            #$cont =~ s/^\W+//;
            #$cont =~ s/\W+$//;
            $cont .= ' ...</em>';
            $cont = '<em>... '.$cont;
            push @{$hl->{$uuid}->{$key}}, $cont;
          }
          $highlights{'Page content'} = $hl->{$uuid}->{$key};
        }
        when (m/^page_title/){
          unless($highlights{'Page title'}){
            $highlights{'Page title'} = $hl->{$uuid}->{$key};
          }
        }
        when ('curator_note'){
          $highlights{'Curator notes'} = $hl->{$uuid}->{$key};
        }
      }
    }
    if(%highlights) {
      push @{$args{display}}, {label => 'Matches', value => \%highlights};
    }
  }
  return $class->$orig(%args);
};

__PACKAGE__->meta->make_immutable;

1;