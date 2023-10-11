package Test::HGNC::DB::Accessor::Gene::CustomDownload;

use Test::Class::Moose;
use Module::Spy qw(spy_on);
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::Gene::CustomDownload;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Gene::CustomDownload' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_class( $test->class_name->new({
    attrs => ['gd_hgnc_id'],
    chrs  => [1],
    where => q(a = b AND c ILIKE 'HGNC:1'),
    order => 'a',
    prefix => 1,
    limit => 10,
    statuses => ['Approved'],
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(
    attrs   chrs   where  data
    order  prefix  limit  statuses
  );
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
};

sub test_attrs {
  my $test = shift;
  throws_ok {$test->mock_class->attrs([qw(wibble)])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->attrs, [qw(gd_hgnc_id)], 'retrieved the attrs correctly';
}

sub test_chrs {
  my $test = shift;
  throws_ok {$test->mock_class->chrs([qw(wibble)])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->chrs, [qw(1)], 'retrieved the chrs correctly';
}

sub test_where {
  my $test = shift;
  throws_ok {$test->mock_class->where(q(wibble))} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->where, q{a = b AND c ILIKE 'HGNC:1'}, 'retrieved the where clause correctly';
}

sub test_order {
  my $test = shift;
  throws_ok {$test->mock_class->order(q(wibble))} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->order, 'a', 'retrieved the order correctly';
}

sub test_prefix {
  my $test = shift;
  throws_ok {$test->mock_class->prefix(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->prefix, 1, 'retrieved the prefix bool correctly';
}

sub test_limit {
  my $test = shift;
  throws_ok {$test->mock_class->limit(10)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->limit, 10, 'retrieved the limit correctly';
}

sub test_statuses {
  my $test = shift;
  throws_ok {$test->mock_class->statuses([qw(wibble)])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->statuses, [qw(Approved)], 'retrieved the statuses correctly';
}


#sql
sub test_sql_all {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map REGEXP '^1([^0-9|$])')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_no_chr {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{chrs} = [];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_X_chr {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map LIKE '%X%')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{chrs} = ['X'];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_XandY_chr {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map LIKE 'X%Y%')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{chrs} = ['XandY'];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_mito_chr {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map = 'mitochondria')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{chrs} = ['mito'];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_res_chr {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map = 'reserved')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{chrs} = ['res'];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_gt2_chr {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map LIKE '3%')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{chrs} = ['3'];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_no_status {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map REGEXP '^1([^0-9|$])')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{statuses} = [];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_many_statuses {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map REGEXP '^1([^0-9|$])')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a LIMIT 10}
  );
  $test->mock_class->{statuses} = ['Approved', 'Entry Withdrawn'];
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_no_order {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map REGEXP '^1([^0-9|$])')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{LIMIT 10}
  );
  $test->mock_class->{order} = undef;
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_sql_no_limit {
  my $test = shift;
  my $exp = join ' ', (
    q{SELECT CONCAT('HGNC:', gd_hgnc_id) AS gd_hgnc_id FROM pub_hgnc},
    q{left outer join gene_has_family on pub_hgnc.gd_hgnc_id = gene_has_family.hgnc_id},
    q{left outer join family_new family on gene_has_family.family_id = family.id},
    q{WHERE (gd_pub_chrom_map REGEXP '^1([^0-9|$])')},
    q{AND (gd_status = 'Approved')},
    q{AND a = b},
    q{AND c LIKE '1'},
    q{GROUP BY gd_hgnc_id},
    q{ORDER BY a }
  );
  $test->mock_class->{limit} = undef;
  my $res = $test->mock_class->sql;
  $res =~ s/\s{1,}/ /g;
  is $res, $exp, 'should create the correct sql';
}

sub test_data {
  my $test = shift;
  my $spy = spy_on($test->mock_class, 'sql');
  $spy->and_call_through();
  my $data = $test->mock_class->data;
  ok $spy->calls_any(), 'should use the SQL stored in the object';
  ok $data, 'should ask the DB for the results of the SQL query';
}

1;