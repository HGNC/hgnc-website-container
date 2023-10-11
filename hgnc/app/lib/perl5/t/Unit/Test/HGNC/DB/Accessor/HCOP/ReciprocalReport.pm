package Test::HGNC::DB::Accessor::HCOP::ReciprocalReport;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::HCOP::ReciprocalReport;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::HCOP::ReciprocalReport' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_class( $test->class_name->new({
    query_type => 'symbol',
    query_value => 'BRAF',
    query_taxon => 9598,
    target_taxons => [qw(9606)],
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(query_type query_value query_taxon target_taxons report error);
};

sub test_query_type {
  my $test = shift;
  throws_ok {$test->mock_class->query_type('hgnc')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->query_type, 'symbol', 'retrieved the query_type correctly';
}

sub test_query_value {
  my $test = shift;
  throws_ok {$test->mock_class->query_value('ARAF')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->query_value, 'BRAF', 'retrieved the query_value correctly';
}

sub test_query_taxon {
  my $test = shift;
  throws_ok {$test->mock_class->query_taxon(9606)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->query_taxon, '9598', 'retrieved the query_taxon correctly';
}

sub test_target_taxons {
  my $test = shift;
  throws_ok {$test->mock_class->target_taxons([9879])} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->target_taxons->[0], '9606', 'retrieved the target_taxons correctly';
}


sub test_my_report {
  my $test = shift;
  $test->mock_class->db_connection->dbh->{mock_add_resultset} = {
    sql     => $test->mock_class->sql,
    results => [
      [qw(
        orth_id
        taxon_a
        taxon_b
        db_id_a
        db_id_b
        ensembl_a
        ensembl_b
        entrez_a
        entrez_b
        symbol_a
        symbol_b
        symbol_source_a
        symbol_source_b
        name_a
        name_b
        source_name_a
        source_name_b
        locus_type_a
        locus_type_b
        locus_source_a
        locus_source_b
        class_a
        class_b
        chr_a
        chr_b
        support
        text_link_a
        text_link_b
        sort_order
      )],
      [
        '115560544',
        '9606',
        '9598',
        'HGNC:1097',
        'VGNC:14003',
        'ENSG00000157764',
        'ENSPTRG00000019769',
        '673',
        '463781',
        'BRAF',
        'BRAF',
        'HGNC',
        'VGNC',
        'B-Raf proto-oncogene, serine/threonine kinase',
        'B-Raf proto-oncogene, serine/threonine kinase',
        'HGNC',
        'VGNC',
        'gene with protein product',
        'gene with protein product',
        'HGNC',
        'VGNC',
        'HGNC',
        'VGNC',
        '7q34',
        '7',
        'EggNOG,Ensembl,HomoloGene,Panther,Treefam,OrthoMCL,OrthoDB,OMA,NCBI',
        'ENOG410RWTE,ENSG00000157764,3197,HUMAN|HGNC=1097|UniProtKB=P15056,ENSP00000288602,ENSP00000288602,EOG090M02TV,HUMAN25910,673',
        'ENOG410RWTE,ENSPTRG00000019769,3197,PANTR|Ensembl=ENSPTRG00000019769|UniProtKB=H2QVI0,ENSPTRP00000033866,ENSPTRP00000033866,EOG090M02TV,PANTR16198,463781',
        '20042'
      ]
    ]
  };
  my $report = $test->mock_class->report;
  isa_ok $report, 'HGNC::Report::HCOP', 'the reference returned';
  throws_ok {$test->mock_class->report([])} qr/read-only\saccessor/, 'should not act as a setter';
  
}

sub test_error {
  my $test = shift;
  $test->mock_class->db_connection->dbh->{mock_add_resultset} = {
    sql     => $test->mock_class->sql,
    results => [
      [],
      []
    ]
  };
  my $report = $test->mock_class->report;
  my $error = $test->mock_class->error;
  isa_ok $error, 'HGNC::Report::Warning', 'the error returned';
  is $test->mock_class->error->warn, 'NOT FOUND', 'retrieved an error';
  is $test->mock_class->error->message, 'Cannot find BRAF', 'retrieved an error message';
}

1;