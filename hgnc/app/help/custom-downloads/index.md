---
layout: default
title: Custom downloads help
date: 2016-07-14
mod_date: Thursday, July 14, 2016
author: Kristian Gray
editor: Kristian Gray
published: true
---

<p>The <a href="/download/custom">HGNC Custom Downloads</a> application serves as a front end for a MySQL database and provides a web-based interface which allows users to select columns of data for output, execute limited SQL queries, and save searches for future reference.</p>

<h2>Overview</h2>
<ol>
  <li>Select columns to display from the checkboxes at the top of the page (see <a href="/help/custom-downloads#fielddefinitions">Field Definitions</a> for more information about what the columns represent).</li>
  <li>
    Select Status to be displayed:
    <ul>
      <li><em>Approved</em> - these genes have HGNC-approved gene symbols</li>
      <li><em>Entry and symbol withdrawn</em> - these previously approved genes are no longer thought to exist (entry withdrawn) or have been
  merged into other entries (symbol withdrawn)</li>
    </ul>
  </li>
  <li>
    Select Chromosomes to display data from (if no individual chromosomes are selected all chromosomes are displayed, i.e. 'Select all Chromosomes' is the default setting)
    <ul><li>'reserved' are symbols we have not publicly associated with a chromosomal location.</li></ul>
  </li>
  <li>The WHERE field enables you to specify an SQL query (see <a href="/help/custom-downloads#patternmatching">Pattern Matching</a> and also the <a href="http://dev.mysql.com/doc/refman/5.1/en/string-comparison-functions.html">MySQL reference pages</a> for more information)</li>
  <li>ORDER BY sets which column is used to order the data (this defaults to Approved Symbol)</li>
  <li>The LIMIT field takes an integer and restricts the number of lines returned by the script to the specified integer</li>
  <li>
    Output format specifies how the data is displayed
    <ul>
      <li><strong>"Text"</strong> displays the data as a tab delimited text file <a href="/cgi-bin/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_app_sym%20LIKE%20%27KLF%25%27&submit=submit">Example</a></li>
      <li><strong>"Make URL"</strong> creates a URL to the results page so that you can copy the URL, saving the query for bookmarks or scripts</li>
    </ul>
  </li>
</ol>
<p>
  If you want to change the column order in the Text output this can be done by clearing all the chosen column checkboxes and then selecting them in the order you would like to see them displayed.
</p>

<h2><a name="fielddefinitions"></a>Curated field definitions</h2>
<p>The SQL data type is listed in brackets after the field name and the columns are tab delimited.</p>

<div id="gd_hgnc_id" class="attribute">
  <h3>
    <a name="gd_hgnc_id"></a>HGNC ID <small>DB name: gd_hgnc_id (int)</small>
  </h3>
  <div>
    <p>A unique ID provided by the HGNC. In the HTML results page this ID links to the HGNC Symbol Report for that gene.</p>
  </div>
</div>

<div id="gd_app_sym" class="attribute">
  <h3>
    <a name="gd_app_sym"></a>Approved Symbol <small>DB name: gd_app_sym (varchar(255))</small>
  </h3>
  <div>
    <p>The official gene symbol that has been approved by the HGNC and is publicly available. Symbols are approved based on specific <a href="/about/guidelines">HGNC nomenclature guidelines</a>. In the HTML results page this ID links to the HGNC Symbol Report for that gene.</p>
  </div>
</div>

<div id="gd_app_name" class="attribute">
  <h3>
    <a name="gd_app_name"></a>Approved Name <small>DB name: gd_app_name (text)</small>
  </h3>
  <div>
    <p>The official gene name that has been approved by the HGNC and is publicly available. Names are approved based on specific <a href="/about/guidelines">HGNC nomenclature guidelines</a>.</p>
  </div>
</div>

<div id="gd_status" class="attribute">
  <h3>
    <a name="gd_status"></a>Status <small>DB name: gd_status (varchar(50))</small>
  </h3>
  <div>
    <p>Indicates whether the gene is classified as:</p>
    <ul>
      <li><em>Approved</em> - these genes have HGNC-approved gene symbols</li>
      <li><em>Entry withdrawn</em> - these previously approved genes are no longer thought to exist</li>
      <li><em>Symbol withdrawn</em> - a previously approved record that has since been merged into a another record</li>
    </ul>
  </div>
</div>

<div id="gd_locus_type" class="attribute">
  <h3>
    <a name="gd_locus_type"></a>Locus Type <small>DB name: gd_locus_type (varchar(100))</small>
  </h3>
  <div>
    <p>Specifies the type of locus described by the given entry:</p>
    <ul>
      <li><em>complex locus constituent</em> - transcriptional unit that is part of a named complex locus</li>
      <li><em>endogenous retrovirus</em> - integrated retroviral elements that are transmitted through the germline</li>
      <li><em>fragile site</em> - a heritable locus on a chromosome that is prone to DNA breakage</li>
      <li><em>gene with protein product</em> - protein-coding genes (the protein may be predicted and of unknown function)</li>
      <li><em>immunoglobulin gene</em> - gene segments that undergo somatic recombination to form heavy or light chain immunoglobulin genes</li>
      <li><em>immunoglobulin pseudogene</em> - immunoglobulin gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
      <li><em>phenotype only</em> - mapped phenotypes</li>
      <li><em>pseudogene</em> - genomic DNA sequences that are similar to protein-coding genes but do not encode a functional protein</li>
      <li><em>readthrough</em> - a naturally occurring transcript containing coding sequence from two or more genes that can also be transcribed individually</li>
      <li><em>region</em> - extents of genomic sequence that contain one or more genes, also applied to non-gene areas that do not fall into other types</li>
      <li><em>RNA, cluster</em> - region containing a cluster of small non-coding RNA genes</li>
      <li><em>RNA, long non-coding</em> - non-protein coding genes that encode long non-coding RNAs (lncRNAs); these are at least 200 nt and are represented by a processed trancript and/or at least 3 ESTs</li>
      <li><em>RNA, micro</em> - non-protein coding genes that encode microRNAs (miRNAs)</li>
      <li><em>RNA, misc</em> - non-protein coding genes that encode miscellaneous types of small ncRNAs</li>
      <li><em>RNA, ribosomal</em> - non-protein coding genes that encode ribosomal RNAs (rRNAs)</li>
      <li><em>RNA, small nuclear</em> - non-protein coding genes that encode small nuclear RNAs (snRNAs)</li>
      <li><em>RNA, small nucleolar</em> - non-protein coding genes that encode small nucleolar RNAs (snoRNAs) containing C/D or H/ACA box domains</li>  
      <li><em>RNA, transfer</em> - non-protein coding genes that encode transfer RNAs (tRNAs)</li>
      <li><em>RNA, vault</em> - non-protein coding genes that encode large ribonucleoprotein particles in the cytoplasm known as vaults</li>
      <li><em>RNA, Y</em> - non-protein coding genes that encode components of the Ro60 ribonucleoprotein particle</li>
      <li><em>T cell receptor gene</em> - gene segments that undergo somatic recombination to form either alpha, beta, gamma or delta chain T cell receptor genes</li>
      <li><em>T cell receptor pseudogene</em> - T cell receptor gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
      <li><em>transposable element</em> - a segment of repetitive DNA that can move, or retrotranspose, to new sites within the genome</li>
      <li><em>unknown</em> - entries where the locus type is currently unknown</li>
      <li><em>virus integration site</em> - target sequence for the integration of viral DNA into the genome</li>
    </ul>
  </div>
</div>

<div id="gd_locus_group" class="attribute">
  <h3>
    <a name="gd_locus_group"></a>Locus Group <small>DB name: gd_locus_group (varchar(100))</small>
  </h3>
  <div>
    <p>Groups <a href="/help/custom-downloads#gd_locus_type">locus types</a> together into related sets. Below is a list of groups and the locus types within the group:</p>
    <ul>
      <li><em>protein-coding gene</em> - contains the "gene with protein product" locus type</li>
      <li>
        <em>non-coding RNA</em> - contains the following locus types:
        <ul>
          <li>RNA, cluster</li>
          <li>RNA, long non-coding</li>
          <li>RNA, micro</li>
          <li>RNA, misc</li>
          <li>RNA, ribosomal</li>
          <li>RNA, small nuclear</li>
          <li>RNA, small nucleolar</li>
          <li>RNA, transfer</li>
          <li>RNA, vault</li>
          <li>RNA, Y</li>
        </ul>
      </li>
      <li>
        <em>pseudogene</em> - contains the following types:
        <ul>
          <li>immunoglobulin pseudogene</li>
          <li>pseudogene</li>
          <li>T cell receptor pseudogene</li>
        </ul>
      </li>
      <li><em>phenotype</em> - contains the "phenotype only" locus type</li>
      <li>
        <em>other</em> - contains the following types:
        <ul>
          <li>endogenous retrovirus</li>
          <li>fragile site</li>
          <li>immunoglobulin gene</li>
          <li>readthrough</li>
          <li>region</li>
          <li>T cell receptor gene</li>
          <li>transposable element</li>
          <li>unknown</li>
          <li>virus integration site</li>
        </ul>
      </li>
    </ul>
  </div>
</div>

<div id="gd_prev_sym" class="attribute">
  <h3>
    <a name="gd_prev_sym"></a>Previous Symbols <small>DB name: gd_prev_sym (text)</small>
  </h3>
  <div>
    <p>Symbols previously approved by the HGNC for this gene. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_prev_name" class="attribute">
  <h3>
    <a name="gd_prev_name"></a>Previous Names <small>DB name: gd_prev_name (text)</small>
  </h3>
  <div>
    <p>Gene names previously approved by the HGNC for this gene. This field can contain multiple values. Each value is enclosed in double quote marks and placed in a comma delimited list.</p>
  </div>
</div>

<div id="gd_aliases" class="attribute">
  <h3>
    <a name="gd_aliases"></a>Alias symbols <small>DB name: gd_aliases (text)</small>
  </h3>
  <div>
    <p>Other symbols used to refer to this gene. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_name_aliases" class="attribute">
  <h3>
    <a name="gd_name_aliases"></a>Alias names <small>DB name: gd_name_aliases (text)</small>
  </h3>
  <div>
    <p>Other names used to refer to this gene. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_pub_chrom_map" class="attribute">
  <h3>
    <a name="gd_pub_chrom_map"></a>Chromosome <small>DB name: gd_pub_chrom_map (varchar(255))</small>
  </h3>
  <div>
    <p>Indicates the location of the gene or region on the chromosome.</p>
  </div>
</div>

<div id="gd_date2app_or_res" class="attribute">
  <h3>
    <a name="gd_date2app_or_res"></a>Date Approved <small>>DB name: gd_date2app_or_res (date)</small>
  </h3>
  <div>
    <p>Date the gene symbol and name were approved by the HGNC.</p>
  </div>
</div>

<div id="gd_date_mod" class="attribute">
  <h3>
    <a name="gd_date_mod"></a>Date Modified <small>DB name: gd_date_mod (date)</small>
  </h3>
  <div>
    <p>If applicable, the date the entry was modified by the HGNC.</p>
  </div>
</div>

<div id="gd_date_sym_change" class="attribute">
  <h3>
    <a name="gd_date_sym_change"></a>Date Symbol Changed <small>DB name: gd_date_sym_change (date)</small>
  </h3>
  <div>
    <p>If applicable, the date the gene symbol was last changed by the HGNC from a previously approved symbol. Many genes receive approved symbols and names which are viewed as temporary (eg C2orf#) or are non-ideal when considered in the light of subsequent information. In the case of individual genes a change to the name (and subsequently the symbol) is only made if the original name is seriously misleading.</p>
  </div>
</div>

<div id="gd_date_name_change" class="attribute">
  <h3>
    <a name="gd_date_name_change"></a>Date Name Changed <small>DB name: gd_date_name_change (date)</small>
  </h3>
  <div>
    <p>If applicable, the date the gene name was last changed by the HGNC from a previously approved name.</p>
  </div>
</div>

<div id="gd_pub_acc_ids" class="attribute">
  <h3>
    <a name="gd_pub_acc_ids"></a>Accession Numbers <small>DB name: gd_pub_acc_ids (text)</small>
  </h3>
  <div>
    <p>Accession numbers for each entry selected by the HGNC. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_enz_ids" class="attribute">
  <h3>
    <a name="gd_enz_ids"></a>Enzyme ID <small>DB name: gd_enz_ids (text)</small>
  </h3>
  <div>
    <p>Enzyme entries have <a href="http://www.chem.qmul.ac.uk/iubmb/enzyme/">Enzyme Commission (EC)</a> numbers associated with them that indicate the hierarchical functional classes to which they belong. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_pub_eg_id" class="attribute">
  <h3>
    <a name="gd_pub_eg_id"></a>NCBI Gene ID <small>DB name: gd_pub_eg_id (int)</small>
  </h3>
  <div>
    <p><a href="https://www.ncbi.nlm.nih.gov/gene">Gene</a> at the NCBI provide curated sequence and descriptive information about genetic loci including official nomenclature, aliases, sequence accessions, phenotypes, EC numbers, MIM numbers, UniGene clusters, homology, map locations, and related web sites. In the HTML results page this ID links to the NCBI Gene page for that gene.</p>
  </div>
</div>

<div id="gd_ccds_ids" class="attribute">
  <h3>
    <a name="gd_ccds_ids"></a>CCDS ID <small>DB name: gd_ccds_ids (text)</small>
  </h3>
  <div>
    <p><a href="https://www.ncbi.nlm.nih.gov/CCDS">The Consensus CDS (CCDS) project</a> is a collaborative effort to identify a core set of human and mouse protein coding regions that are consistently annotated and of high quality. The long term goal is to support convergence towards a standard set of gene annotations. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_vega_ids" class="attribute">
  <h3>
    <a name="gd_vega_ids"></a>VEGA ID <small>DB name: gd_vega_ids (text)</small>
  </h3>
  <div>
    <p>This contains a curated <a href="http://vega.sanger.ac.uk">VEGA</a> gene ID.</p>
  </div>
</div>

<div id="gd_lsdb_links" class="attribute">
  <h3>
    <a name="gd_lsdb_links"></a>Locus Specific Databases <small>DB name: gd_lsdb_links (text)</small>
  </h3>
  <div>
    <p>This contains a list of links to databases or database entries pertinent to the gene.</p>
  </div>
</div>

<div id="gd_mgd_id" class="attribute">
  <h3>
    <a name="gd_mgd_id"></a>Mouse Genome Database ID <small>DB name: gd_mgd_id (varchar(50))</small>
  </h3>
  <div>
    <p><a href="http://www.informatics.jax.org/">MGI</a> identifier. In the HTML results page this ID links to the MGI Report for that gene. This field can contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_other_ids" class="attribute">
  <h3>
    <a name="gd_other_ids"></a>Specialist Database Links <small>DB name: gd_other_ids (text)</small>
  </h3>
  <div>
    <p>This column contains links to specialist databases with a particular interest in that symbol/gene (also see Specialist Database IDs). This field contains multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_other_ids_list" class="attribute">
  <h3>
    <a name="gd_other_ids_list"></a>Specialist Database IDs <small>DB name: gd_other_ids_list (text)</small>
  </h3>
  <div>
    <p>The Specialist Database Links column contains HTML links to the database in question. This column contains the database ID only. It is a comma delimited list with each position dedicated to a particular database:</p>
    <ol>
      <li><a href="http://microrna.sanger.ac.uk/">miRBase</a> the microRNA database</li>
      <li><a href="http://genome.weizmann.ac.il/horde/pages/about_us">HORDE ID</a> Human Olfactory Receptor Data Exploratorium</li>
      <li><a href="http://www.hcdm.org/">CD</a> Human Cell Differentiation Antigens</li>
      <li>NA - this column is left blank in this comma separated field.</li>
      <li><a href="http://www-snorna.biotoul.fr/">snoRNABase</a> database of human H/ACA and C/D box snoRNAs</li>
      <li><a href="http://www.interfil.org/">Intermediate Filament</a> DB Human Intermediate Filament Database</li>
      <li><a href="http://www.guidetopharmacology.org/">IUPHAR/BPS Guide to pharmacology</a> Committee on Receptor Nomenclature and Drug Classification.(mapped)</li>
      <li><a href="http://www.imgt.org/">IMGT/GENE-DB</a> the international ImMunoGeneTics information system for immunoglobulins (mapped)</li>
      <li><a href="https://www.ebi.ac.uk/merops/">MEROPS</a> the peptidase database</li>
      <li><a href="http://www.sanger.ac.uk/genetics/CGP/cosmic/">COSMIC</a> Catalogue Of Somatic Mutations In Cancer</li>
      <li><a href="http://www.orpha.net/consor/cgi-bin/index.php">Orphanet</a> portal for rare diseases and orphan drugs</li>
      <li><a href="http://www.pseudogene.org/">Pseudogene.org</a> database of identified pseudogenes</li>
      <li><a href="http://pirnabank.ibab.ac.in/">piRNABank</a> database of piwi-interacting RNA clusters</li>
      <li><a href="http://homeodb.zoo.ox.ac.uk/">HomeoDB</a> a database of homeobox gene diversity</li>
      <li><a href="http://mamit-trna.u-strasbg.fr/">Mamit-tRNAdb</a> a compilation of mammalian mitochondrial tRNA genes</li>
      <li><a href="http://lncrnadb.com/">lncRNAdb</a> a database providing comprehensive annotations of eukaryotic long non-coding RNAs (lncRNAs). Resource now defunct.</li>
      <li><a href="http://www.bioparadigms.org/slc/intro.htm">BioParadigms SLC tables</a> provides the latest up-to-date information on the SLC families and their members.</li>
    </ol>
    <p>Most of these IDs have undergone manual curation, however a few are mapped from regularly updated files kindly provided by the specialist database. When we add new databases these will be appended to the end of this list. This field contains multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_pub_ensembl_id" class="attribute">
  <h3>
    <a name="gd_pub_ensembl_id"></a>Ensembl Gene ID <small>DB name: gd_pub_ensembl_id varchar(50)</small>
  </h3>
  <div>
    <p>This column contains a manually curated Ensembl Gene ID.</p>
  </div>
</div>

<div id="gd_pubmed_ids" class="attribute">
  <h3>
    <a name="gd_pubmed_ids"></a>Pubmed IDs <small>DB name: gd_pubmed_ids (text)</small>
  </h3>
  <div>
    <p>Identifier that links to published articles relevant to the entry in the NCBI's <a href="https://www.ncbi.nlm.nih.gov/pubmed">PubMed database</a>. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="gd_pub_refseq_ids" class="attribute">
  <h3>
    <a name="gd_pub_refseq_ids"></a>RefSeq IDs <small>DB name: gd_pub_refseq_ids (varchar(50))</small>
  </h3>
  <div>
    <p>The Reference Sequence (RefSeq) identifier for that entry, provided by the NCBI. As we do not aim to curate all variants of a gene only one selected RefSeq is displayed per gene report. RefSeq aims to provide a comprehensive, integrated, non-redundant set of sequences, including genomic DNA, transcript (RNA), and protein products. RefSeq identifiers are designed to provide a stable reference for gene identification and characterization, mutation analysis, expression studies, polymorphism discovery, and comparative analyses. In the HTML results page this ID links to the RefSeq page for that entry. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="family_id" class="attribute">
  <h3>
    <a name="family.id"></a>Gene Group ID <small>DB name: family.id (int)</small>
  </h3>
  <div>
    <p>ID used to designate a gene group the gene has been assigned to. Each gene group has an associated group ID and group name. If a particular gene is a member of more than one gene group, the IDs and the names will be shown in the same order. This field can contain multiple values as a pipe (i.e |) delimited list.</p>
  </div>
</div>

<div id="family_name" class="attribute">
  <h3>
    <a name="family.name"></a>Gene Group Name <small>DB name: faily.name (text)</small>
  </h3>
  <div>
    <p>Name given to a gene group the gene has been assigned to. Each gene group has an associated group ID and group name. If a particular gene is a member of more than one gene group, the IDs and the names will be shown in the same order. This field can contain multiple values as a pipe (i.e |) delimited list.</p>
  </div>
</div>

<h2>Mapped field definitions</h2>
<p>Please note that <strong>mapped data</strong> are derived from external sources and as such are not subject to our strict checking and curation procedures. They should therefore be treated with some caution.</p>

<div id="md_mgd_id" class="attribute">
  <h3>
    <a name="md_mgd_id"></a>Mouse Genome Database ID <small>DB name: md_mgd_id (varchar(50))</small>
  </h3>
  <div>
    <p><a href="http://www.informatics.jax.org/">MGI</a> identifier. In the HTML results page this ID links to the MGI Report for that gene. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="md_rgd_id" class="attribute">
  <h3>
    <a name="md_rgd_id"></a>Rat Genome Database ID <small>DB name: md_rgd_id (varchar(50))</small>
  </h3>
  <div>
    <p><a href="http://rgd.mcw.edu/">RGD</a> identifier. In the HTML results page this ID links to the RGD Report for that gene. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="md_eg_id" class="attribute">
  <h3>
    <a name="md_eg_id"></a>NCBI Gene ID <small>DB name: md_eg_id (int)</small>
  </h3>
  <div>
    <p><a href="https://www.ncbi.nlm.nih.gov/gene">Gene</a> at the NCBI provide curated sequence and descriptive information about genetic loci including official nomenclature, aliases, sequence accessions, phenotypes, EC numbers, MIM numbers, UniGene clusters, homology, map locations, and related web sites. In the HTML results page this ID links to the Entrez Gene page for that gene. Entrez Gene has replaced LocusLink.</p>
  </div>
</div>

<div id="md_mim_id" class="attribute">
  <h3>
    <a name="md_mim_id">Omim ID <small>DB Name: md_mim_id (int)</small></a>
  </h3>
  <div>
    <p>Identifier provided by <a href="http://www.omim.org/">Online Mendelian Inheritance in Man</a> (OMIM). This database is described as a catalog of human genes and genetic disorders containing textual information and links to additional related resources. In the HTML results page this ID links to the OMIM page for that entry. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="md_refseq_id" class="attribute">
  <h3>
    <a name="md_refseq_id"></a>RefSeq <small>DB name: md_refseq_id (varchar(50))</small>
  </h3>
  <div>
    <p>The Reference Sequence (<a href="https://www.ncbi.nlm.nih.gov/refseq/">RefSeq</a>) identifier for that entry, provided by the NCBI. As we do not aim to curate all variants of a gene only one mapped RefSeq is displayed per gene report. RefSeq aims to provide a comprehensive, integrated, non-redundant set of sequences, including genomic DNA, transcript (RNA), and protein products. RefSeq identifiers are designed to provide a stable reference for gene identification and characterization, mutation analysis, expression studies, polymorphism discovery, and comparative analyses. In the HTML results page this ID links to the RefSeq page for that entry. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="md_prot_id" class="attribute">
  <h3>
    <a name="md_prot_id"></a>UniProt ID <small>DB name: md_prot_id (varchar(50))</small>
  </h3>
  <div>
    <p>The UniProt identifier, provided by the <a href="https://www.ebi.ac.uk/">EBI</a>. The UniProt Protein Knowledgebase is described as a curated protein sequence database that provides a high level of annotation, a minimal level of redundancy and high level of integration with other databases. In the HTML results page this ID links to the <a href="http://www.uniprot.org">UniProt</a> page for that entry. This field may contain multiple values as a comma delimited list.</p>
  </div>
</div>

<div id="md_ensembl_id" class="attribute">
  <h3>
    <a name="md_ensembl_id"></a>Ensembl Gene ID <small>DB name: md_ensembl_id (varchar(50))</small>
  </h3>
  <div>
    <p>The Ensembl ID is derived from the current build of the <a href="https://www.ensembl.org/">Ensembl</a> database and provided by the Ensembl team.</p>
  </div>
</div>

<div id="md_vega_id" class="attribute">
  <h3>
    <a name="md_vega_id"></a>Vega gene ID <small>DB name: md_vega_id (varchar(50))</small>
  </h3>
  <div>
    <p>The Vega gene ID is derived from the current build of the <a href="http://vega.sanger.ac.uk/">Vega</a> database and provided by the Vega team.</p>
  </div>
</div>

<div id="md_ucsc_id" class="attribute">
  <h3>
    <a name="md_ucsc_id"></a>UCSC <small>DB name: md_ucsc_id (varchar(50))</small>
  </h3>
  <div>
    <p>The UCSC ID is derived from the current build of the <a href="http://genome.cse.ucsc.edu/">UCSC</a> database</p>
  </div>
</div>

<div id="md_lncipedia" class="attribute">
  <h3>
    <a name="md_lncipedia"></a>LNCipedia <small>DB name: md_lncipedia (varchar(15))</small>
  </h3>
  <div>
    <p>LNCipedia is a public database for long non-coding RNA (lncRNA) sequence and annotation.</p>
    <p>LNCipedia IDs that are return via the custom downloads tool are derived from the current build of the <a href="https://lncipedia.org/">LNCipedia</a> database</p>
  </div>
</div>

<div id="md_gtrnadb" class="attribute">
  <h3>
    <a name="md_gtrnadb"></a>GtRNAdb <small>DB name: md_gtrnadb (varchar(20))</small>
  </h3>
  <div>
    <p>GtRNAdb contains tRNA gene predictions made by tRNAscan-SE on complete or nearly complete genomes.</p>
    <p>GtRNAdb IDs that are return via the custom downloads tool are derived from the current build of the <a href="http://gtrnadb.ucsc.edu/">GtRNAdb</a> database</p>
  </div>
</div>

<div id="md_agr" class="attribute">
  <h3>
    <a name="md_agr"></a>AGR HGNC ID <small>DB name: md_agr (varchar(20))</small>
  </h3>
  <div>
    <p>The primary mission of the <a href="https://www.alliancegenome.org">Alliance of Genome Resources</a> is to develop and maintain sustainable genome information resources that facilitate the use of diverse model organisms in understanding the genetic and genomic basis of human biology, health and disease.</p>
    <p>AGR HGNC IDs that are return via the custom downloads tool are derived from the current build of the <a href="https://www.alliancegenome.org">Alliance of Genome Resources</a> database and can be used to link to the AGR's Human gene page.</p> 
  </div>
</div>
<div id="mane_select_ensembl_nuc_acc" class="attribute">
  <h3>
    <a name="mane_select.ensembl_nuc_acc"></a>MANE Select Ensembl transcript ID <small>DB name: mane_select.ensembl_nuc_acc (varchar(20))</small>
  </h3>
  <div>
    <p><a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">Matched Annotation from NCBI and EMBL-EBI (MANE)</a> is a collaboration between the National Center for Biotechnology Information (NCBI) and the European Molecular Biology Laboratories-European Bioinformatics Institute (EMBL-EBI). The goal of this project is to provide a minimal set of matching RefSeq and Ensembl transcripts of human protein-coding genes, where the transcripts from a matched pair are identical (5’ UTR, coding region and 3’ UTR), but retain their respective identifiers.</p>
    <p>A MANE Select transcript is one high-quality representative transcript per protein-coding gene that is well-supported by experimental data and represents the biology of the gene.</p>
    <p>MANE Select Ensembl transcript IDs/accessions that are return via the custom downloads tool are derived from the current build of the <a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">MANE Select</a> resource and can be used to link to the MANE Select transcript within EMBL-EBI's Ensembl where you can retrieve more information about the transcript.</p>
  </div>
</div>
<div id="mane_select_refseq_nuc_acc" class="attribute">
  <h3>
    <a name="mane_select.refseq_nuc_acc"></a>MANE Select RefSeq transcript ID <small>DB name: mane_select.refseq_nuc_acc (varchar(20))</small>
  </h3>
  <div>
    <p><a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">Matched Annotation from NCBI and EMBL-EBI (MANE)</a> is a collaboration between the National Center for Biotechnology Information (NCBI) and the European Molecular Biology Laboratories-European Bioinformatics Institute (EMBL-EBI). The goal of this project is to provide a minimal set of matching RefSeq and Ensembl transcripts of human protein-coding genes, where the transcripts from a matched pair are identical (5’ UTR, coding region and 3’ UTR), but retain their respective identifiers.</p>
    <p>A MANE Select transcript is one high-quality representative transcript per protein-coding gene that is well-supported by experimental data and represents the biology of the gene.</p>
    <p>MANE Select RefSeq transcript IDs/accessions that are return via the custom downloads tool are derived from the current build of the <a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">MANE Select</a> resource and can be used to link to the MANE Select transcript within NCBI's RefSeq where you can retrieve more information about the transcript.</p>
  </div>
</div>

<h2><a name="patternmatching"></a>Pattern matching</h2>
<p>SQL syntax can be used within the <strong>WHERE</strong> box to limit the data returned to a particular set. The main operators are <strong>=, LIKE, SIMILAR TO and ~</strong>. Negative versions of each of these operators can also be obtained (see below).</p>

<p>The general syntax of an SQL pattern matching command is <tt>column_name OPERATOR 'pattern'</tt>. This specifies that you wish to select entries within column <tt>column_name</tt> that contain or match in some way the specified <tt>pattern</tt>. See <a href="/help/custom-downloads#fielddefinitions">Field Definitions</a> for a description of the content of each column.</p>

<p>For more information on patten matching see the <a href="http://dev.mysql.com/doc/refman/5.1/en/string-comparison-functions.html">MySQL reference pages</a></p>

<h3>Equals</h3>
<ul>
  <li>= is the most simple of the pattern matching operators available</li>
  <li>= can be used to select data in which the column entry is exactly equal to '<tt>pattern</tt>'.</li>
  <li>
    A useful example may be to limit the search to pseudogenes only using:
    <ul>
      <li><a href="/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_locus_type%20=%20%27pseudogene%27"><tt>gd_locus_type = 'pseudogene'</tt></a></li>
    </ul>
  </li>
  <li>
    NOT = or != can be used to give the reverse result to =, eg to exclude pseudogenes from the search, use. (Note the limit of 15 records to increase the search speed):
    <ul>
      <li><a href="/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_locus_type%20!=%20%27pseudogene%27"><tt>gd_locus_type != 'pseudogene'</tt></a></li>
    </ul>
  </li>
</ul>

<h3>LIKE</h3>
<ul>
  <li>LIKE is case insensitive and useful for slightly more complex queries in which a non-exact match is required</li>
  <li>
    It can be used to select data in which the column entry matches a pattern containing the wildcards % or _:
    <ul>
      <li>% matches 1 or more characters of any type</li>
      <li>_ matches any single character</li>
    </ul>
  </li>
  <li>
    This is useful, for example, to limit the search to genes with approved symbols that begin with a string like OPN, using:
    <ul>
      <li><a href="/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_app_sym%20LIKE%20%27OPN%25%27"><tt>gd_app_sym LIKE 'OPN%'</tt></a></li>
    </ul>
  </li>
  <li>NOT LIKE gives the reverse result to LIKE</li>
  <li>
    LIKE pattern matches always cover the entire string. To match a pattern anywhere within a string, the pattern must therefore start and end with a percent sign. For example, to select host genes use:
    <ul>
      <li><a href="/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_app_name%20LIKE%20%27%25host%20gene%25%27"><tt>gd_app_name LIKE '%host gene%'</tt></a></li>
    </ul>
  </li>
</ul>

<h3>Terms can be combined with and/or</h3>
Examples:

The whole opsin group (opsins and rhodopsin):

<ul><li><a href="/download/custom?col=gd_hgnc_id&col=gd_app_sym&col=gd_app_name&col=gd_status&col=gd_prev_sym&col=gd_aliases&col=gd_pub_chrom_map&col=gd_pub_acc_ids&col=gd_pub_refseq_ids&status=Approved&status=Entry%20Withdrawn&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=gd_app_sym%20LIKE%20%27OPN%25%27%20or%20gd_app_sym%20=%20%27RHO%27"><tt>gd_app_sym LIKE 'OPN%' or gd_app_sym = 'RHO'</tt></a></li></ul>
