package Test::HGNC::CaptchaForm::RequestSymbol;
use Test::Class::Moose;
use Test::MockModule;
use HGNC::CaptchaForm::RequestSymbol;
use HTTP::Response;
use Test::LWP::UserAgent;

with qw(
  Test::HGNC::CaptchaForm
  Test::Class::Moose::Role::AutoUse
);

BEGIN {
  has 'mocked_class' => ( is => 'rw', isa => 'HGNC::CaptchaForm::RequestSymbol' );
  has 'send_called'  => ( is => 'rw', isa => 'Bool');
  has 'mailer'  => ( is => 'rw', isa => 'HGNC::Mailer');
}

sub test_setup {
  my $self = shift;
  my $module = Test::MockModule->new('HGNC::Mailer');
  my $send_called = 0;
  my $mailer = '';
  $module->mock( send => sub {
    $mailer = shift;
    $send_called = 1;
  } );
  my $ua = Test::LWP::UserAgent->new;
  $ua->map_response(
    qr{recaptcha/api/siteverify}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], q({"success": true}))
  );
  $self->mocked_class( HGNC::CaptchaForm::RequestSymbol->new({
    group_name => 'Wibble',
    first_name => 'Wobble',
    email => 'kris@ebi.ac.uk',
    affiliation => 'EMBL-EBI',
    pub_status => 'unpublished',
    pub_info => 'Whole lot of wibble!',
    symbol => 'WBL1',
    gene_name => 'Wibble 1',
    species => 'Human',
    chrm => '1',
    alias => 'w1',
    ext_gene_id => '3672',
    seq_acc_id => 'NM_009389',
    dna_seq => 'ATGGGGTAG',
    prot_seq => 'MG',
    comments => 'Wibble wobble, bibble bobble',
    recaptcha => 'wibble',
    _user_agent => $ua
  }));
  $self->send_called($send_called);
  $self->mailer($mailer);
}

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(
    new
    group_name
    first_name
    email
    affiliation
    pub_status
    pub_info
    symbol
    gene_name
    species
    chrm
    alias
    ext_gene_id
    seq_acc_id
    dna_seq
    prot_seq
    comments
    _user_agent
  );
  ok my $mailer = $test->mocked_class, 'We should have a RequestSymbol';
  isa_ok $mailer, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new()} qr/Attribute.*required/, 'should throw an error if required parameters are not provided';
  ok $test->send_called, 'Would send an email';
  
  my @message = (
    q(First name: Wobble),
    q(Surname: Wibble),
    q(Email: kris@ebi.ac.uk),
    q(Affiliation: EMBL-EBI),
    q(Species: Human),
    q(Proposed gene symbol: WBL1),
    q(Proposed gene name/description: Wibble 1),
    q(Other names used (aliases/synonyms): w1),
    q(Chromosomal location: 1),
    q(Entrez Gene ID/Ensembl Gene ID: 3672),
    q(Sequence accession IDs: NM_009389),
    q(Publication status: unpublished),
    q(PMIDs/manuscript details:),
    q(Whole lot of wibble!),
    qq(),
    q(DNA sequence:),
    q(ATGGGGTAG),
    qq(),
    q(Protein sequence:),
    q(MG),
    qq(),
    q(Additional information:),
    q(Wibble wobble, bibble bobble)
  );
  my $message = join "\n", @message;
  my $email = {
    'to' => 'hgnc@genenames.org',
    'subject' => 'Gene symbol request: WBL1',
    'from' => 'kris@ebi.ac.uk',
    'message' => $message
  };
  is $test->mailer->{to}, $email->{to}, 'should create the expected email';
  is $test->mailer->{subject}, $email->{subject}, 'should create the expected subject';
  is $test->mailer->{from}, $email->{from}, 'should create the expected from';
  is $test->mailer->{message}, $email->{message}, 'should create the expected message';
};

sub test_group_name {
  my $test = shift;
  is $test->mocked_class->group_name, 'Wibble', 'fetches correct "group_name"';
}

sub test_first_name {
  my $test = shift;
  is $test->mocked_class->first_name, 'Wobble', 'fetches correct "first_name"';
}

sub test_email {
  my $test = shift;
  is $test->mocked_class->email, 'kris@ebi.ac.uk', 'fetches correct "email"';
  my $bool = $test->mocked_class->errors ? 0 : 1;
  ok $bool, 'Should have no errors';
  $test->mocked_class->email('wibble');
  $bool = $test->mocked_class->errors ? 1 : 0;
  ok $bool, 'Should have errors if not an email format';
}

sub test_affiliation {
  my $test = shift;
  is $test->mocked_class->affiliation, 'EMBL-EBI', 'fetches correct "affiliation"';
}

sub test_pub_status {
  my $test = shift;
  is $test->mocked_class->pub_status, 'unpublished', 'fetches correct "pub_status"';
}

sub test_pub_info {
  my $test = shift;
  is $test->mocked_class->pub_info, 'Whole lot of wibble!', 'fetches correct "pub_info"';
}

sub test_symbol {
  my $test = shift;
  is $test->mocked_class->symbol, 'WBL1', 'fetches correct "symbol"';
  my $bool = $test->mocked_class->errors ? 0 : 1;
  ok $bool, 'Should have no errors';
  $test->mocked_class->email('');
  $bool = $test->mocked_class->errors ? 1 : 0;
  ok $bool, 'Should have errors if no symbol';
}

sub test_gene_name {
  my $test = shift;
  is $test->mocked_class->gene_name, 'Wibble 1', 'fetches correct "gene_name"';
}

sub test_species {
  my $test = shift;
  is $test->mocked_class->species, 'Human', 'fetches correct "species"';
}

sub test_chrm {
  my $test = shift;
  is $test->mocked_class->chrm, '1', 'fetches correct "chrm"';
}

sub test_alias {
  my $test = shift;
  is $test->mocked_class->alias, 'w1', 'fetches correct "alias"';
}

sub test_ext_gene_id {
  my $test = shift;
  is $test->mocked_class->ext_gene_id, '3672', 'fetches correct "ext_gene_id"';
}

sub test_seq_acc_id {
  my $test = shift;
  is $test->mocked_class->seq_acc_id, 'NM_009389', 'fetches correct "seq_acc_id"';
}

sub test_dna_seq {
  my $test = shift;
  is $test->mocked_class->dna_seq, 'ATGGGGTAG', 'fetches correct "dna_seq"';
}

sub test_prot_seq {
  my $test = shift;
  is $test->mocked_class->prot_seq, 'MG', 'fetches correct "prot_seq"';
}

sub test_comments {
  my $test = shift;
  is $test->mocked_class->comments, 'Wibble wobble, bibble bobble', 'fetches correct "comments"';
}

sub test_recaptcha {
  my $self = shift;
  my $error_bool = defined $self->mocked_class->errors ? 0 : 1;
  ok $error_bool, 'should have no errors if recaptcha handshake correct';

  my $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{recaptcha/api/siteverify}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], q({"success": false}))
  );
  $self->mocked_class( $self->class_name->new({
    group_name => 'Wibble',
    first_name => 'Wobble',
    email => 'kris@ebi.ac.uk',
    affiliation => 'EMBL-EBI',
    pub_status => 'unpublished',
    pub_info => 'Whole lot of wibble!',
    symbol => 'WBL1',
    gene_name => 'Wibble 1',
    species => 'Human',
    chrm => '1',
    alias => 'w1',
    ext_gene_id => '3672',
    seq_acc_id => 'NM_009389',
    dna_seq => 'ATGGGGTAG',
    prot_seq => 'MG',
    comments => 'Wibble wobble, bibble bobble',
    recaptcha => 'wibble',
    _user_agent => $useragent
  }));
  $error_bool = defined $self->mocked_class->errors ? 1 : 0;
  ok $error_bool, 'should create an error if problem with recaptcha';
}

1;