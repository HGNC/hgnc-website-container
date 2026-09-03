package HGNC::CaptchaForm::RequestSymbol;

use Modern::Perl '2010';
use Moose;
use Email::Valid;
use HGNC::Mailer;

use namespace::autoclean;

has group_name => (
  isa      => 'Maybe[Str]',
  is       => 'rw',
  default  => '',
  lazy     => 1
);

has first_name => (
  isa      => 'Maybe[Str]',
  is       => 'rw',
  default  => '',
  lazy     => 1
);

has email => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  trigger => \&_test_email,
  default  => ''
);

has affiliation => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has pub_status => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has consent => (
  isa => 'Maybe[Str]',
  is => 'ro',
  default  => 'None'
);

has pub_info => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has symbol => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  trigger => \&_test_symbol,
  default  => ''
);

has gene_name => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has locus_type => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has chrm => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has alias => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has ext_gene_id => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has seq_acc_id => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has dna_seq => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has prot_seq => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has comments => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  default  => ''
);

has is_test => (
  isa      => 'Maybe[Bool]',
  is => 'ro',
  default => 0
);

with 'HGNC::CaptchaForm';

# The action used by grecaptcha.enterprise.execute() on the request
# symbol page; the assessment must match it.
has '+expected_action' => ( default => 'request_symbol' );

sub _test_email {
  my ($self, $email) = @_;
  if($email){
    unless (Email::Valid->address($email)){
      $self->_add_error('Email', "$email is an invalid email address");
    }
  }
  else {
    $self->_add_error('Email', 'Not provided');
  }
}

sub _test_symbol {
  my ($self, $symbol) = @_;
  $self->_add_error('Proposed gene symbol', 'Not provided') unless $symbol =~ m/(.*\w.*)/s;
}

sub BUILD {
  my $self = shift;
  unless($self->errors || $self->is_test) {
    my $message_template = join("\n",
      q(First name: %s),
      q(Surname: %s),
      q(Consent: %s),
      q(Email: %s),
      q(Affiliation: %s),
      q(Locus type: %s),
      q(Proposed gene symbol: %s),
      q(Proposed gene name/description: %s),
      q(Other names used (aliases/synonyms): %s),
      q(Chromosomal location: %s),
      q(Entrez Gene ID/Ensembl Gene ID: %s),
      q(Sequence accession IDs: %s),
      q(Publication status: %s),
      qq(PMIDs/manuscript details:\n%s\n),
      qq(DNA sequence:\n%s\n),
      qq(Protein sequence:\n%s\n),
      qq(Additional information:\n%s)
    );
    my $message = sprintf $message_template,
                          $self->first_name,
                          $self->group_name,
                          $self->consent,
                          $self->email,
                          $self->affiliation,
                          $self->locus_type,
                          $self->symbol,
                          $self->gene_name,
                          $self->alias,
                          $self->chrm,
                          $self->ext_gene_id,
                          $self->seq_acc_id,
                          $self->pub_status,
                          $self->pub_info,
                          $self->dna_seq,
                          $self->prot_seq,
                          $self->comments;
    my $subject = sprintf 'HGNC gene symbol request: %s', $self->symbol;
    HGNC::Mailer->new(
      to      => 'nome@ebi.ac.uk',
      #to      => 'kris@ebi.ac.uk',
      from    => $self->email,
      subject => $subject,
      message => $message
    )->send;
  }
  if ($self->is_test){
    my @errors = grep {! m/^Recaptcha/} @{$self->errors};
    if(scalar @errors){
      $self->{errors} = \@errors;
    }
    else {
      $self->{errors} = undef;
      $self->clear_errors;
    }
  }
}

__PACKAGE__->meta->make_immutable;