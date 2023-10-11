package Test::Download::Custom::Service;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use LWP::UserAgent;
use namespace::autoclean;

has _user_agent => (
  isa => 'LWP::UserAgent',
  is => 'ro',
  lazy => 1,
  default  => sub {
    my $ua = LWP::UserAgent->new;
    return $ua;
  },
);

has 'response' => (
  isa => 'HTTP::Response',
  is => 'ro',
  lazy => 1,
  default => sub {
    my $self = shift;
    return $self->_user_agent->get($self->url);
  }
);

has 'url' => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

sub tests {
  my $self = shift;
  my $response = $self->response;
  ok $response->is_success, "Returns code 200";
  ok $response->header( 'Content-Type' ) =~ m/text\/plain/, 'Should return plain text content type';
  my @results;
  foreach my $row (split m/\n/, $response->content){
    push @results, [split(m/\t/, $row)];
  }
  
  cmp_deeply \@results, [
    [
      'HGNC ID',
      'Approved symbol',
      'Approved name',
      'Status',
      'Previous symbols',
      'Synonyms',
      'Chromosome',
      'Accession numbers',
      'RefSeq IDs'
    ],
    [
      'HGNC:1097',
      'BRAF',
      'B-Raf proto-oncogene, serine/threonine kinase',
      'Approved',
      '',
      'BRAF1',
      '7q34',
      'M95712',
      'NM_004333'
    ]
  ], "Fetches the expected data";

}

sub run {
  my $self = shift;
  $self->tests;
  done_testing();
}

Test::Download::Custom::Service->new(
  url => 'http://localhost:3001/cgi-bin/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_app_sym%20=%20%27BRAF%27&submit=submit',
)->run;

1;