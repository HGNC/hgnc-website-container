package Test::Tools::HCOP::Service::HCOP;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use JSON qw( decode_json );

extends qw(
  Test::JSONService
);

has expected_results => (
  is => 'ro',
  isa => 'HashRef',
  init_arg => undef,
  builder => '_build_expected_results'
);

sub _build_expected_results {
  my $self = shift;
  return {
    'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9606&q_type=symbol&q=BRAF' => {
      species_name     => "Human",
      gene_symbol_link => "/data/gene-symbol-report/#!/hgnc_id/HGNC:1097",
      locus_type       => "gene with protein product",
      gene_symbol      => "BRAF",
      mod_source       => "HGNC",
      mod_id           => "HGNC:1097",
      predictions      => {
        chicken => [
          {
            species_name     => "Chicken",
            reciprocal       => "/tools/hcop/#!/?qtax_id=9031&ttax_id=9606&qtype=ensembl&q=ENSGALG00000012865&submit=submit",
            gene_symbol_link => "http://birdgenenames.org/cgnc/GeneReport?id=CGNC:9744",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=Q04982&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSGALP00000020950#tabview=tab1"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=CHICK|Gene=BRAF|UniProtKB=Q04982"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ggal|ENSGALP00000020950"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Gallus_gallus;g1=ENSGALG00000012865;gene=ENSG00000157764"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              }
            ],
            gene_symbol        => "BRAF",
            mod_source         => "CGNC",
            mod_id             => "CGNC:9744",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSGALG00000012865",
            gene_symbol_source => "CGNC",
            tax_id             => "9031",
            chrom_location     => "1",
            gene_name_source   => "CGNC",
            class              => "Approved",
            gene_name          => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id       => "396239"
          },
          {
            species_name     => "Chicken",
            reciprocal       => "/tools/hcop/#!/?qtax_id=9031&ttax_id=9606&qtype=ensembl&q=ENSGALG00000004998&submit=submit",
            gene_symbol_link => "http://birdgenenames.org/cgnc/GeneReport?id=CGNC:3714",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              }
            ],
            gene_symbol        => "RAF1",
            mod_source         => "CGNC",
            mod_id             => "CGNC:3714",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSGALG00000004998",
            gene_symbol_source => "CGNC",
            tax_id             => "9031",
            chrom_location     => "12",
            gene_name_source   => "CGNC",
            class              => "Approved",
            gene_name          => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id       => "396245"
          }
        ],
        opossum => [
          {
            species_name       => "Opossum",
            reciprocal         => "/tools/hcop/#!/?qtax_id=13616&ttax_id=9606&qtype=ensembl&q=ENSMODG00000013637&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSMODG00000013637",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100024057",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "8",
            tax_id             => "13616",
            evidence           => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=F7FV05&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "PhylomeDB",
                url    => "http://phylomedb.org/phylome_514?id=3&seqid=Phy00095X3_MONDO&phyid=514"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Monodelphis_domestica;g1=ENSMODG00000013637;gene=ENSG00000157764"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSMODP00000034042#tabview=tab1"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=MONDO|Ensembl=ENSMODG00000013637|UniProtKB=F7FV05"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410UFH0"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=mdom|ENSMODP00000034042"
              }
            ],
            class        => "Gene",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100024057"
          },
          {
            species_name       => "Opossum",
            reciprocal         => "/tools/hcop/#!/?qtax_id=13616&ttax_id=9606&qtype=ensembl&q=ENSMODG00000006307&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSMODG00000006307",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100015410",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "6",
            tax_id             => "13616",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=mdom|ENSMODP00000007826"
              }
            ],
            class        => "Gene",
            gene_symbol  => "RAF1",
            gene_name    => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100015410"
          }
        ],
        rat => [
          {
            species_name     => "Rat",
            reciprocal       => "/tools/hcop/#!/?qtax_id=10116&ttax_id=9606&qtype=ensembl&q=ENSRNOG00000010957&submit=submit",
            gene_symbol_link => "http://rgd.mcw.edu/tools/genes/genes_view.cgi?id=RGD:619908",
            locus_type       => "protein-coding",
            evidence         => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=F1M9C3&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=rnor|ENSRNOP00000014604"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG411AXS1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Rattus_norvegicus;g1=ENSRNOG00000010957;gene=ENSG00000157764"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSRNOP00000014604#tabview=tab1"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=RAT|RGD=619908|UniProtKB=F1M9C3"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              }
            ],
            gene_symbol        => "Braf",
            mod_id             => "RGD:619908",
            locus_type_source  => "RGD",
            ensembl_id         => "ENSRNOG00000010957",
            gene_symbol_source => "RGD",
            tax_id             => "10116",
            chrom_location     => "4",
            gene_name_source   => "RGD",
            class              => "Approved",
            ncbi_gene_id       => "114486",
            gene_name          => "B-Raf proto-oncogene, serine/threonine kinase"
          },
          {
            species_name     => "Rat",
            reciprocal       => "/tools/hcop/#!/?qtax_id=10116&ttax_id=9606&qtype=ensembl&q=ENSRNOG00000010838&submit=submit",
            gene_symbol_link => "http://rgd.mcw.edu/tools/genes/genes_view.cgi?id=RGD:2148",
            locus_type       => "protein-coding",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=rnor|ENSRNOP00000048890"
              }
            ],
            gene_symbol        => "Araf",
            mod_id             => "RGD:2148",
            locus_type_source  => "RGD",
            ensembl_id         => "ENSRNOG00000010838",
            gene_symbol_source => "RGD",
            tax_id             => "10116",
            chrom_location     => "X",
            gene_name_source   => "RGD",
            class              => "Approved",
            ncbi_gene_id       => "64363",
            gene_name          => "A-Raf proto-oncogene, serine/threonine kinase"
          },
          {
            species_name     => "Rat",
            reciprocal       => "/tools/hcop/#!/?qtax_id=10116&ttax_id=9606&qtype=ensembl&q=ENSRNOG00000010153&submit=submit",
            gene_symbol_link => "http://rgd.mcw.edu/tools/genes/genes_view.cgi?id=RGD:3531",
            locus_type       => "protein-coding",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=rnor|ENSRNOP00000013831"
              }
            ],
            gene_symbol        => "Raf1",
            mod_id             => "RGD:3531",
            locus_type_source  => "RGD",
            ensembl_id         => "ENSRNOG00000010153",
            gene_symbol_source => "RGD",
            tax_id             => "10116",
            chrom_location     => "4",
            gene_name_source   => "RGD",
            class              => "Approved",
            ncbi_gene_id       => "24703",
            gene_name          => "Raf-1 proto-oncogene, serine/threonine kinase"
          }
        ],
        anole_lizard => [
          {
            species_name       => "Anole lizard",
            reciprocal         => "/tools/hcop/#!/?qtax_id=28377&ttax_id=9606&qtype=ensembl&q=ENSACAG00000011178&submit=submit",
            locus_type_source  => "Ensembl",
            ensembl_id         => "ENSACAG00000011178",
            gene_symbol_link   => "https://www.ensembl.org/id/ENSACAG00000011178",
            gene_symbol_source => "Ensembl",
            locus_type         => "protein_coding",
            tax_id             => "28377",
            chrom_location     => "5",
            gene_name_source   => "Ensembl",
            evidence           => [
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=G1KL20&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSACAP00000011088#tabview=tab1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Anolis_carolinensis;g1=ENSACAG00000011178;gene=ENSG00000157764"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=ANOCA|Ensembl=ENSACAG00000011178|UniProtKB=G1KL20"
              }
            ],
            class       => "Gene",
            gene_symbol => "BRAF",
            gene_name   => "B-Raf proto-oncogene, serine/threonine kinase [Source:HGNC Symbol;Acc:HGNC:1097]"
          },
          {
            species_name       => "Anole lizard",
            reciprocal         => "/tools/hcop/#!/?qtax_id=28377&ttax_id=9606&qtype=ensembl&q=ENSACAG00000013194&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSACAG00000013194",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100557613",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "2",
            tax_id             => "28377",
            evidence           => [
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              }
            ],
            class        => "Gene",
            gene_symbol  => "raf1",
            gene_name    => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100557613"
          }
        ],
        horse => [
          {
            species_name       => "Horse",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9796&ttax_id=9606&qtype=ensembl&q=ENSECAG00000002746&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSECAG00000002746",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100065760",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "4",
            tax_id             => "9796",
            evidence           => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=F6RRT4&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSECAP00000003689#tabview=tab1"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=HORSE|Ensembl=ENSECAG00000002746|UniProtKB=F6RRT4"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Equus_caballus;g1=ENSECAG00000002746;gene=ENSG00000157764"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410UFH0"
              }
            ],
            class        => "Gene",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100065760"
          },
          {
            species_name       => "Horse",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9796&ttax_id=9606&qtype=ensembl&q=ENSECAG00000005116&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSECAG00000005116",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100050968",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "16",
            tax_id             => "9796",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ecab|XP_001492628"
              }
            ],
            class        => "Gene",
            gene_symbol  => "LOC100050968",
            gene_name    => "RAF proto-oncogene serine/threonine-protein kinase pseudogene",
            ncbi_gene_id => "100050968"
          },
          {
            species_name       => "Horse",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9796&ttax_id=9606&qtype=ensembl&q=ENSECAG00000011807&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSECAG00000011807",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100051110",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "16",
            tax_id             => "9796",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ecab|XP_001492290"
              }
            ],
            class        => "Gene",
            gene_symbol  => "RAF1",
            gene_name    => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100051110"
          }
        ],
        chimp => [
          {
            species_name       => "Chimp",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9598&ttax_id=9606&qtype=ensembl&q=ENSPTRG00000019769&submit=submit",
            mod_id             => "VGNC:14003",
            locus_type_source  => "VGNC",
            ensembl_id         => "ENSPTRG00000019769",
            locus_type         => "gene with protein product",
            gene_symbol_source => "VGNC",
            gene_name_source   => "VGNC",
            chrom_location     => "7",
            tax_id             => "9598",
            evidence           => [
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSPTRP00000033866#tabview=tab1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Pan_troglodytes;g1=ENSPTRG00000019769;gene=ENSG00000157764"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=PANTR|Ensembl=ENSPTRG00000019769|UniProtKB=H2QVI0"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7VDWJZ"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410RWTE"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ptro|ENSPTRP00000033866"
              }
            ],
            class        => "Approved",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "463781"
          },
          {
            species_name       => "Chimp",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9598&ttax_id=9606&qtype=ensembl&q=ENSPTRG00000014635&submit=submit",
            mod_id             => "VGNC:12161",
            locus_type_source  => "VGNC",
            ensembl_id         => "ENSPTRG00000014635",
            locus_type         => "gene with protein product",
            gene_symbol_source => "VGNC",
            gene_name_source   => "VGNC",
            chrom_location     => "3",
            tax_id             => "9598",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ptro|ENSPTRP00000025252"
              }
            ],
            class        => "Approved",
            gene_symbol  => "RAF1",
            gene_name    => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "460182"
          }
        ],
        zebrafish => [
          {
            species_name     => "Zebrafish",
            reciprocal       => "/tools/hcop/#!/?qtax_id=7955&ttax_id=9606&qtype=ensembl&q=ENSDARG00000017661&submit=submit",
            gene_symbol_link => "http://zfin.org/ZDB-GENE-040805-1",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=Q1LYG2&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSDARP00000048390#tabview=tab1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Danio_rerio;g1=ENSDARG00000017661;gene=ENSG00000157764"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=DANRE|ZFIN=ZDB-GENE-040805-1|UniProtKB=Q1LYG2"
              },
              {
                source => "ZFIN",
                url    => "http://zfin.org/ZDB-GENE-040805-1"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=drer|ENSDARP00000048390"
              }
            ],
            gene_symbol        => "braf",
            mod_source         => "ZFIN",
            mod_id             => "ZDB-GENE-040805-1",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSDARG00000017661",
            gene_symbol_source => "ZFIN",
            tax_id             => "7955",
            chrom_location     => "4",
            gene_name_source   => "ZFIN",
            class              => "Approved",
            gene_name          => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id       => "403065"
          },
          {
            species_name     => "Zebrafish",
            reciprocal       => "/tools/hcop/#!/?qtax_id=7955&ttax_id=9606&qtype=ensembl&q=ENSDARG00000054533&submit=submit",
            gene_symbol_link => "http://zfin.org/ZDB-GENE-050102-2",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=drer|ENSDARP00000071167"
              }
            ],
            gene_symbol        => "araf",
            mod_source         => "ZFIN",
            mod_id             => "ZDB-GENE-050102-2",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSDARG00000054533",
            gene_symbol_source => "ZFIN",
            tax_id             => "7955",
            chrom_location     => "5",
            gene_name_source   => "ZFIN",
            class              => "Approved",
            gene_name          => "A-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id       => "403063"
          },
          {
            species_name     => "Zebrafish",
            reciprocal       => "/tools/hcop/#!/?qtax_id=7955&ttax_id=9606&qtype=ensembl&q=ENSDARG00000096415&submit=submit",
            gene_symbol_link => "http://zfin.org/ZDB-GENE-990415-41",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              }
            ],
            gene_symbol        => "raf1a",
            mod_source         => "ZFIN",
            mod_id             => "ZDB-GENE-990415-41",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSDARG00000096415",
            gene_symbol_source => "ZFIN",
            tax_id             => "7955",
            chrom_location     => "23",
            gene_name_source   => "ZFIN",
            class              => "Approved",
            gene_name          => "Raf-1 proto-oncogene, serine/threonine kinase a",
            ncbi_gene_id       => "30716"
          },
          {
            species_name     => "Zebrafish",
            reciprocal       => "/tools/hcop/#!/?qtax_id=7955&ttax_id=9606&qtype=ensembl&q=ENSDARG00000059406&submit=submit",
            gene_symbol_link => "http://zfin.org/ZDB-GENE-090826-2",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7R7WQ7"
              }
            ],
            gene_symbol        => "raf1b",
            mod_source         => "ZFIN",
            mod_id             => "ZDB-GENE-090826-2",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSDARG00000059406",
            gene_symbol_source => "ZFIN",
            tax_id             => "7955",
            chrom_location     => "11",
            gene_name_source   => "ZFIN",
            class              => "Approved",
            gene_name          => "Raf-1 proto-oncogene, serine/threonine kinase b",
            ncbi_gene_id       => "557109"
          }
        ],
        cattle => [
          {
            species_name     => "Cattle",
            reciprocal       => "/tools/hcop/#!/?qtax_id=9913&ttax_id=9606&qtype=ensembl&q=ENSBTAG00000021761&submit=submit",
            gene_symbol_link => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=536051",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410UFH0"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSBTAP00000029006#tabview=tab1"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=BOVIN|Ensembl=ENSBTAG00000021761|UniProtKB=F1MDL4"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Bos_taurus;g1=ENSBTAG00000021761;gene=ENSG00000157764"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              }
            ],
            gene_symbol        => "BRAF",
            mod_source         => "BGD",
            mod_id             => "BT25565",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSBTAG00000021761",
            gene_symbol_source => "NCBI",
            tax_id             => "9913",
            chrom_location     => "4",
            gene_name_source   => "NCBI",
            class              => "Gene",
            gene_name          => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id       => "536051"
          }
        ],
        platypus => [
          {
            species_name       => "Platypus",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9258&ttax_id=9606&qtype=ensembl&q=ENSOANG00000013389&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSOANG00000013389",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100086380",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "Un",
            tax_id             => "9258",
            evidence           => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=F7DEX8&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSOANP00000021130#tabview=tab1"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410UFH0"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Ornithorhynchus_anatinus;g1=ENSOANG00000013389;gene=ENSG00000157764"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=ORNAN|Ensembl=ENSOANG00000013389|UniProtKB=F7DEX8"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7SXR18"
              }
            ],
            class        => "Gene",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100086380"
          }
        ],
        dog => [
          {
            species_name       => "Dog",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9615&ttax_id=9606&qtype=ensembl&q=ENSCAFG00000003907&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSCAFG00000003907",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=475526",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "16",
            tax_id             => "9615",
            evidence           => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=F1P874&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSCAFP00000005842#tabview=tab1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Canis_familiaris;g1=ENSCAFG00000003907;gene=ENSG00000157764"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=clup|ENSCAFP00000005841"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=CANFA|Ensembl=ENSCAFG00000003907|UniProtKB=F1P874"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410UFH0"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              }
            ],
            class        => "Gene",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "475526"
          },
          {
            species_name       => "Dog",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9615&ttax_id=9606&qtype=ensembl&q=ENSCAFG00000015115&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSCAFG00000015115",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=491857",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "X",
            tax_id             => "9615",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=clup|ENSCAFP00000022298"
              }
            ],
            class        => "Gene",
            gene_symbol  => "ARAF",
            gene_name    => "A-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "491857"
          },
          {
            species_name       => "Dog",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9615&ttax_id=9606&qtype=ensembl&q=ENSCAFG00000004951&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSCAFG00000004951",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=484648",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "20",
            tax_id             => "9615",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=clup|ENSCAFP00000007376"
              }
            ],
            class        => "Gene",
            gene_symbol  => "RAF1",
            gene_name    => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "484648"
          }
        ],
        xenopus => [
          {
            species_name     => "Xenopus",
            reciprocal       => "/tools/hcop/#!/?qtax_id=8364&ttax_id=9606&qtype=ensembl&q=ENSXETG00000004845&submit=submit",
            gene_symbol_link => "http://www.xenbase.org/gene/showgene.do?method=displayGeneSummary&geneId=XB-GENE-1014202",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=F6V946&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSXETP00000010512#tabview=tab1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Xenopus tropicalis;g1=ENSXETG00000004845;gene=ENSG00000157764"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7F5128"
              }
            ],
            gene_symbol        => "braf",
            mod_source         => "XENBASE",
            mod_id             => "XB-GENE-1014202",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSXETG00000004845",
            gene_symbol_source => "XENBASE",
            tax_id             => "8364",
            chrom_location     => "Un",
            gene_name_source   => "XENBASE",
            class              => "Approved",
            gene_name          => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id       => "779570"
          },
          {
            species_name       => "Xenopus",
            reciprocal         => "/tools/hcop/#!/?qtax_id=8364&ttax_id=9606&qtype=ensembl&q=ENSXETG00000022936&submit=submit",
            locus_type_source  => "Ensembl",
            ensembl_id         => "ENSXETG00000022936",
            gene_symbol_link   => "https://www.ensembl.org/id/ENSXETG00000022936",
            gene_symbol_source => "Ensembl",
            locus_type         => "protein_coding",
            tax_id             => "8364",
            chrom_location     => "GL173002.1",
            gene_name_source   => "Ensembl",
            evidence           => [
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7F5128"
              }
            ],
            class       => "Gene",
            gene_symbol => "araf",
            gene_name   => "A-Raf proto-oncogene, serine/threonine kinase [Source:Xenbase;Acc:XB-GENE-5755831]"
          },
          {
            species_name       => "Xenopus",
            reciprocal         => "/tools/hcop/#!/?qtax_id=8364&ttax_id=9606&qtype=ensembl&q=ENSXETG00000020163&submit=submit",
            locus_type_source  => "Ensembl",
            ensembl_id         => "ENSXETG00000020163",
            gene_symbol_link   => "https://www.ensembl.org/id/ENSXETG00000020163",
            gene_symbol_source => "Ensembl",
            locus_type         => "protein_coding",
            tax_id             => "8364",
            chrom_location     => "GL174314.1",
            gene_name_source   => "Ensembl",
            evidence           => [
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7F5128"
              }
            ],
            class       => "Gene",
            gene_symbol => "raf1",
            gene_name   => "Raf-1 proto-oncogene, serine/threonine kinase [Source:Xenbase;Acc:XB-GENE-6053330]"
          }
        ],
        mouse => [
          {
            species_name     => "Mouse",
            reciprocal       => "/tools/hcop/#!/?qtax_id=10090&ttax_id=9606&qtype=ensembl&q=ENSMUSG00000002413&submit=submit",
            gene_symbol_link => "http://www.informatics.jax.org/marker/MGI:88190",
            locus_type       => "protein coding gene",
            evidence         => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=P28028&idtype=proteinid&all_or_selection=selection&specieslist=264&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=MOUSE|MGI=MGI=88190|UniProtKB=P28028"
              },
              {
                source => "HGNC",
                url    => "/data/gene-symbol-report/#!/hgnc_id/HGNC:1097"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG411AXS1"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=mmus|ENSMUSP00000002487"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Mus_musculus;g1=ENSMUSG00000002413;gene=ENSG00000157764"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSMUSP00000002487#tabview=tab1"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              }
            ],
            gene_symbol        => "Braf",
            mod_id             => "MGI:88190",
            locus_type_source  => "MGI",
            ensembl_id         => "ENSMUSG00000002413",
            gene_symbol_source => "MGI",
            tax_id             => "10090",
            chrom_location     => "6",
            gene_name_source   => "MGI",
            class              => "Approved",
            ncbi_gene_id       => "109880",
            gene_name          => "Braf transforming gene"
          },
          {
            species_name     => "Mouse",
            reciprocal       => "/tools/hcop/#!/?qtax_id=10090&ttax_id=9606&qtype=ensembl&q=ENSMUSG00000001127&submit=submit",
            gene_symbol_link => "http://www.informatics.jax.org/marker/MGI:88065",
            locus_type       => "protein coding gene",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=mmus|ENSMUSP00000001155"
              }
            ],
            gene_symbol        => "Araf",
            mod_id             => "MGI:88065",
            locus_type_source  => "MGI",
            ensembl_id         => "ENSMUSG00000001127",
            gene_symbol_source => "MGI",
            tax_id             => "10090",
            chrom_location     => "X",
            gene_name_source   => "MGI",
            class              => "Approved",
            ncbi_gene_id       => "11836",
            gene_name          => "Araf proto-oncogene, serine/threonine kinase"
          },
          {
            species_name     => "Mouse",
            reciprocal       => "/tools/hcop/#!/?qtax_id=10090&ttax_id=9606&qtype=ensembl&q=ENSMUSG00000000441&submit=submit",
            gene_symbol_link => "http://www.informatics.jax.org/marker/MGI:97847",
            locus_type       => "protein coding gene",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=mmus|ENSMUSP00000108571"
              }
            ],
            gene_symbol        => "Raf1",
            mod_id             => "MGI:97847",
            locus_type_source  => "MGI",
            ensembl_id         => "ENSMUSG00000000441",
            gene_symbol_source => "MGI",
            tax_id             => "10090",
            chrom_location     => "6",
            gene_name_source   => "MGI",
            class              => "Approved",
            ncbi_gene_id       => "110157",
            gene_name          => "v-raf-leukemia viral oncogene 1"
          }
        ],
        c_elegans => [
          {
            species_name       => "C.elegans",
            reciprocal         => "/tools/hcop/#!/?qtax_id=6239&ttax_id=9606&qtype=ensembl&q=WBGene00003030&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "WBGene00003030",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=177436",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "IV",
            tax_id             => "6239",
            evidence           => [
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Caenorhabditis_elegans;g1=WBGene00003030;gene=ENSG00000157764"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/Y73B6A.5a.2#tabview=tab1"
              },
              {
                source => "PhylomeDB",
                url    => "http://phylomedb.org/phylome_514?id=3&seqid=Phy0003773_CAEEL&phyid=514"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=CAEEL|WormBase=WBGene00003030|UniProtKB=Q07292"
              }
            ],
            class        => "Gene",
            gene_symbol  => "lin-45",
            gene_name    => "Raf homolog serine/threonine-protein kinase",
            ncbi_gene_id => "177436"
          }
        ],
        pig => [
          {
            species_name       => "Pig",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9823&ttax_id=9606&qtype=ensembl&q=ENSSSCG00000016494&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSSSCG00000016494",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=100514612",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "18",
            tax_id             => "9823",
            evidence           => [
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410UFH0"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Sus_scrofa;g1=ENSSSCG00000016494;gene=ENSG00000157764"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSSSCP00000017476#tabview=tab1"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=PIG|Ensembl=ENSSSCG00000016494|UniProtKB=F1SRQ1"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              }
            ],
            class        => "Gene",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "100514612"
          }
        ],
        macaque => [
          {
            species_name       => "Macaque",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9544&ttax_id=9606&qtype=ensembl&q=ENSMMUG00000042793&submit=submit",
            locus_type_source  => "NCBI",
            ensembl_id         => "ENSMMUG00000042793",
            gene_symbol_link   => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=693554",
            gene_symbol_source => "NCBI",
            locus_type         => "protein_coding",
            gene_name_source   => "NCBI",
            chrom_location     => "3",
            tax_id             => "9544",
            evidence           => [
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Macaca_mulatta;g1=ENSMMUG00000042793;gene=ENSG00000157764"
              }
            ],
            class        => "Gene",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "693554"
          }
        ],
        drosophila => [
          {
            species_name     => "Drosophila",
            reciprocal       => "/tools/hcop/#!/?qtax_id=7227&ttax_id=9606&qtype=ensembl&q=FBgn0003079&submit=submit",
            gene_symbol_link => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=31221",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Drosophila_melanogaster;g1=FBgn0003079;gene=ENSG00000157764"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=DROME|FlyBase=FBgn0003079|UniProtKB=P11346"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7F5128"
              }
            ],
            gene_symbol        => "Raf",
            mod_source         => "FLYBASE",
            mod_id             => "FBgn0003079",
            locus_type_source  => "NCBI",
            ensembl_id         => "FBgn0003079",
            gene_symbol_source => "NCBI",
            tax_id             => "7227",
            chrom_location     => "X",
            gene_name_source   => "NCBI",
            class              => "Gene",
            gene_name          => "Raf oncogene",
            ncbi_gene_id       => "31221"
          },
          {
            species_name     => "Drosophila",
            reciprocal       => "/tools/hcop/#!/?qtax_id=7227&ttax_id=9606&qtype=ensembl&q=FBgn0041203&submit=submit",
            gene_symbol_link => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=gene&cmd=retrieve&dopt=default&list_uids=32207",
            locus_type       => "protein_coding",
            evidence         => [
              {
                source => "PhylomeDB",
                url    => "http://phylomedb.org/phylome_514?&id=3&seqid=Phy0005VVS_DROME&phyid=514"
              }
            ],
            gene_symbol        => "LIMK1",
            mod_source         => "FLYBASE",
            mod_id             => "FBgn0041203",
            locus_type_source  => "NCBI",
            ensembl_id         => "FBgn0041203",
            gene_symbol_source => "NCBI",
            tax_id             => "7227",
            chrom_location     => "X",
            gene_name_source   => "NCBI",
            class              => "Gene",
            gene_name          => "LIM-kinase1",
            ncbi_gene_id       => "32207"
          }
        ]
      },
      locus_type_source  => "HGNC",
      ensembl_id         => "ENSG00000157764",
      gene_symbol_source => "HGNC",
      tax_id             => "9606",
      chrom_location     => "7q34",
      gene_name_source   => "HGNC",
      class              => "Approved",
      ncbi_gene_id       => "673",
      gene_name          => "B-Raf proto-oncogene, serine/threonine kinase"
    },
    'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9606&q_type=symbol&q=BRAF&t_tax_id=9598' => {
      species_name     => "Human",
      gene_symbol_link => "/data/gene-symbol-report/#!/hgnc_id/HGNC:1097",
      locus_type       => "gene with protein product",
      gene_symbol      => "BRAF",
      mod_source       => "HGNC",
      mod_id           => "HGNC:1097",
      predictions      => {
        chimp => [
          {
            species_name       => "Chimp",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9598&ttax_id=9606&qtype=ensembl&q=ENSPTRG00000019769&submit=submit",
            mod_id             => "VGNC:14003",
            locus_type_source  => "VGNC",
            ensembl_id         => "ENSPTRG00000019769",
            locus_type         => "gene with protein product",
            gene_symbol_source => "VGNC",
            gene_name_source   => "VGNC",
            chrom_location     => "7",
            tax_id             => "9598",
            evidence           => [
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSPTRP00000033866#tabview=tab1"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Homo_sapiens/multicontigview?s1=Pan_troglodytes;g1=ENSPTRG00000019769;gene=ENSG00000157764"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=PANTR|Ensembl=ENSPTRG00000019769|UniProtKB=H2QVI0"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7VDWJZ"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=HUMAN25910"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG410RWTE"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ptro|ENSPTRP00000033866"
              }
            ],
            class        => "Approved",
            gene_symbol  => "BRAF",
            gene_name    => "B-Raf proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "463781"
          },
          {
            species_name       => "Chimp",
            reciprocal         => "/tools/hcop/#!/?qtax_id=9598&ttax_id=9606&qtype=ensembl&q=ENSPTRG00000014635&submit=submit",
            mod_id             => "VGNC:12161",
            locus_type_source  => "VGNC",
            ensembl_id         => "ENSPTRG00000014635",
            locus_type         => "gene with protein product",
            gene_symbol_source => "VGNC",
            gene_name_source   => "VGNC",
            chrom_location     => "3",
            tax_id             => "9598",
            evidence           => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=ptro|ENSPTRP00000025252"
              }
            ],
            class        => "Approved",
            gene_symbol  => "RAF1",
            gene_name    => "Raf-1 proto-oncogene, serine/threonine kinase",
            ncbi_gene_id => "460182"
          }
        ]
      },
      locus_type_source  => "HGNC",
      ensembl_id         => "ENSG00000157764",
      gene_symbol_source => "HGNC",
      tax_id             => "9606",
      chrom_location     => "7q34",
      gene_name_source   => "HGNC",
      class              => "Approved",
      ncbi_gene_id       => "673",
      gene_name          => "B-Raf proto-oncogene, serine/threonine kinase"
    },
    'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=10090&q_type=symbol&q=BRAF&t_tax_id=9606' => {
      species_name     => "Mouse",
      gene_symbol_link => "http://www.informatics.jax.org/marker/MGI:88190",
      locus_type       => "protein coding gene",
      gene_symbol      => "Braf",
      mod_source       => "MGI",
      mod_id           => "MGI:88190",
      predictions      => {
        human => [
          {
            species_name     => "Human",
            reciprocal       => "/tools/hcop/#!/?qtax_id=9606&ttax_id=10090&qtype=ensembl&q=ENSG00000157764&submit=submit",
            gene_symbol_link => "/data/gene-symbol-report/#!/hgnc_id/HGNC:1097",
            locus_type       => "gene with protein product",
            evidence         => [
              {
                source => "Inparanoid",
                url    => "http://inparanoid8.sbc.su.se/cgi-bin/gene_search.cgi?id=P15056&idtype=proteinid&all_or_selection=selection&specieslist=128&scorelimit=0.05&.submit=Submit+Query&.cgifields=specieslist&.cgifields=idtype&.cgifields=all_or_selection"
              },
              {
                source => "HomoloGene",
                url    => "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              },
              {
                source => "Panther",
                url    => "http://www.pantherdb.org/genes/gene.do?acc=HUMAN|HGNC=1097|UniProtKB=P15056"
              },
              {
                source => "HGNC",
                url    => "/data/gene-symbol-report/#!/hgnc_id/MGI:88190"
              },
              {
                source => "EggNOG",
                url    => "http://eggnogdb.embl.de/#/app/results?target_nogs=ENOG411AXS1"
              },
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=hsap|ENSP00000288602"
              },
              {
                source => "Ensembl",
                url    => "https://www.ensembl.org/Mus_musculus/multicontigview?s1=Homo_sapiens;g1=ENSG00000157764;gene=ENSMUSG00000002413"
              },
              {
                source => "OrthoDB",
                url    => "https://www.orthodb.org/?query=EOG7NPB14"
              },
              {
                source => "Treefam",
                url    => "http://www.treefam.org/family/ENSP00000288602#tabview=tab1"
              },
              {
                source => "OMA",
                url    => "http://omabrowser.org/cgi-bin/gateway.pl?f=DisplayGroup&p1=MOUSE18383"
              }
            ],
            gene_symbol        => "BRAF",
            mod_id             => "HGNC:1097",
            locus_type_source  => "HGNC",
            ensembl_id         => "ENSG00000157764",
            gene_symbol_source => "HGNC",
            tax_id             => "9606",
            chrom_location     => "7q34",
            gene_name_source   => "HGNC",
            class              => "Approved",
            ncbi_gene_id       => "673",
            gene_name          => "B-Raf proto-oncogene, serine/threonine kinase"
          },
          {
            species_name     => "Human",
            reciprocal       => "/tools/hcop/#!/?qtax_id=9606&ttax_id=10090&qtype=ensembl&q=ENSG00000078061&submit=submit",
            gene_symbol_link => "/data/gene-symbol-report/#!/hgnc_id/HGNC:646",
            locus_type       => "gene with protein product",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=hsap|ENSP00000290277"
              }
            ],
            gene_symbol        => "ARAF",
            mod_id             => "HGNC:646",
            locus_type_source  => "HGNC",
            ensembl_id         => "ENSG00000078061",
            gene_symbol_source => "HGNC",
            tax_id             => "9606",
            chrom_location     => "Xp11.3",
            gene_name_source   => "HGNC",
            class              => "Approved",
            ncbi_gene_id       => "369",
            gene_name          => "A-Raf proto-oncogene, serine/threonine kinase"
          },
          {
            species_name     => "Human",
            reciprocal       => "/tools/hcop/#!/?qtax_id=9606&ttax_id=10090&qtype=ensembl&q=ENSG00000132155&submit=submit",
            gene_symbol_link => "/data/gene-symbol-report/#!/hgnc_id/HGNC:9829",
            locus_type       => "gene with protein product",
            evidence         => [
              {
                source => "OrthoMCL",
                url    => "http://orthomcl.org/orthomcl/showRecord.do?name=SequenceRecordClasses.SequenceRecordClass&full_id=hsap|ENSP00000401888"
              }
            ],
            gene_symbol        => "RAF1",
            mod_id             => "HGNC:9829",
            locus_type_source  => "HGNC",
            ensembl_id         => "ENSG00000132155",
            gene_symbol_source => "HGNC",
            tax_id             => "9606",
            chrom_location     => "3p25.2",
            gene_name_source   => "HGNC",
            class              => "Approved",
            ncbi_gene_id       => "5894",
            gene_name          => "Raf-1 proto-oncogene, serine/threonine kinase"
          }
        ]
      },
      locus_type_source  => "MGI",
      ensembl_id         => "ENSMUSG00000002413",
      gene_symbol_source => "MGI",
      tax_id             => "10090",
      chrom_location     => "6",
      gene_name_source   => "MGI",
      class              => "Approved",
      ncbi_gene_id       => "109880",
      gene_name          => "Braf transforming gene"
    }

  };
}

override tests => sub {
  my $self = shift;
  super();
  unless($self->expected_empty || $self->expected_error){
    my $json = JSON->new;
    my $result = $json->decode($self->response->content);
    isa_ok $result, 'HASH', 'The result';
    cmp_deeply $result, $self->expected_results->{$self->url}, 'Has expected data';
  }
};

Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_type=symbol&t_tax_id=9598&q=BRAF',
  expected_error => 1
)->run;

Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9606&t_tax_id=9598&q=BRAF',
  expected_error => 1
)->run;

Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9606&q_type=symbol&t_tax_id=9598',
  expected_error => 1
)->run;


Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9606&q_type=symbol&q=BRAF'
)->run;

Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9606&q_type=symbol&q=BRAF&t_tax_id=9598'
)->run;

Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=10090&q_type=symbol&q=BRAF&t_tax_id=9606'
)->run;

Test::Tools::HCOP::Service::HCOP->new(
  url => 'http://localhost:3001/cgi-bin/orthologs/hcop?q_tax_id=9598&q_type=symbol&q=BRAF&t_tax_id=9606',
  expected_error => 1
)->run;

1;