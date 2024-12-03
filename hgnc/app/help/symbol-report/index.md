---
layout: default
title: Symbol report help
date: 2016-03-02
mod_date: Friday, March 4, 2016
author: Kristian Gray
editor: Kristian Gray
published: true
---

<p>
Each gene with an approved HGNC symbol has its own Symbol Report that contains our manually curated data and links to many other external biomedical resources.  The HGNC "core data" is displayed at the top of the page in a separate box and presents the approved nomenclature, the unique HGNC ID number, aliases, previous nomenclature, locus type, chromosomal location, gene group and a HCOP orthology prediction link. The table below the HGNC "core data" provides links to external resources such as homologs in other species (i.e mouse and rat), nucleotide resources, gene resources, protein resources, clinical resources, publications and other database links.
</p>

<h2>Tags</h2>
<div id="symbols">
  <p>
    <tag label="'Placeholder symbol'" style="background-color: #7f9ed3; padding: 2px; padding-bottom: 5px; border-radius: .25em;"><span class="label"><i class="fa fa-tag"></i> Placeholder symbol</span></tag> - If you have functional data about this gene or its product(s) please <a href="/about/feedback">contact us</a>.
  </p>
  <p>
    <tag label="'Ambiguous symbol'" style="background-color: #7f9ed3; padding: 2px; padding-bottom: 5px; border-radius: .25em;"><span class="label"><i class="fa fa-tag"></i> Ambiguous locus type</span></tag> - This tag is shown when the locus type is uncertain.
  </p>
  <p>
    <tag label="'Stable symbol'" style="background-color: #7f9ed3; padding: 2px; padding-bottom: 5px; border-radius: .25em;"><span class="label"><i class="fa fa-tag"></i> Stable symbol</span></tag> - This tag is shown for a symbol that has been reviewed and should not be subject to future change.
  </p>
  <p>
    <tag label="'Curated'" style="background-color: #fde9b2; padding: 2px; padding-bottom: 5px; border-radius: .25em;"><span class="label" style="color: #454545"><i class="fa fa-tag"></i> Curated</span></tag> - Where links to external resources have been manually curated by a member of the HGNC.
  </p>
  <p>
    <tag label="'VGNC ortholog'" style="background-color: #E4EFD8; border: 1px solid #628f4d; padding: 2px; padding-bottom: 5px; border-radius: .25em;"><span class="label" style="color: #628f4d"><i class="fa fa-tag"></i> VGNC</span></tag> - Derived homology by the HGNC as part of the Vertebrate Gene Nomenclature Committee (VGNC) project.
  </p>
</div>

<div>
  <p>
    The text that follows is a field-by-field guide to the information provided in the Symbol Report.
  </p>
</div>

<h2>Core Data fields</h2>
<div id="app_sym">
  <h3>
    <a name="app_sym"></a>Approved symbol
  </h3>
  <p>
    The official gene symbol approved by the HGNC, which is typically a short form of the gene name. Symbols are approved in accordance with the Guidelines for Human Gene Nomenclature (please refer to our <a href="/about/guidelines">guidelines</a> page).
  </p>
</div>
<div id="app_name">
  <h3><a name="app_name"></a>Approved name</h3>
  <p>
    The full gene name approved by the HGNC; corresponds to the approved symbol above.
  </p>
</div>
<div id="hgnc_id">
  <h3>
    <a name="hgnc_id"></a>HGNC ID
  </h3>
  <p>
    A unique ID provided by the HGNC for each gene with an approved symbol. IDs are of the format HGNC:n, where n is a unique number. HGNC IDs remain stable even if a name or symbol changes.
  </p>
</div>
<div id="prev_syms">
  <h3>
    <a name="prev_syms"></a>Previous symbols
  </h3>
  <p>
    This field displays any symbols that were previously HGNC-approved nomenclature.
  </p>
</div>
<div id="prev_names">
  <h3>
    <a name="prev_names"></a>Previous names
  </h3>
  <p>
    This field displays any names that were previously HGNC-approved nomenclature.
  </p>
</div>
<div id="alias_syms">
  <h3><a name="alias_syms"></a>Alias symbols</h3>
  <p>
    Alternative symbols that have been used to refer to the gene. Aliases may be from literature, from other databases or may be added to represent membership of a gene group.
  </p>
</div>
<div id="alias_names">
  <h3><a name="alias_names"></a>Alias names</h3>
  <p>
    Alternative names for the gene. Aliases may be from literature, from other databases or may be added to represent membership of a gene group.
  </p>
</div>
<div id="locus_type">
  <h3><a name="locus_type"></a>Locus type</h3>
  <p>
    Specifies the genetic class of each gene entry. All HGNC locus types are listed below:
  </p>
  <ul>
    <li><strong>gene with protein product</strong> - protein-coding genes (the protein may be predicted and of unknown function) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001217">SO:0001217</a>)</li>
    <li><strong>RNA, cluster</strong> - region containing a cluster of small non-coding RNA genes</li>
    <li><strong>RNA, long non-coding</strong> - non-protein coding genes that encode long non-coding RNAs (lncRNAs) (<a href="http://sequenceontology.org/browser/current_svn/term/SO:0002127">SO:0002127</a>); these are at least 200 nt in length. Subtypes include intergenic (<a href="http://sequenceontology.org/browser/current_svn/term/SO:0001641">SO:0001641</a>), intronic (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002184">SO:0002184</a>) and antisense (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002182">SO:0002182</a>).</li>
    <li><strong>RNA, micro</strong> - non-protein coding genes that encode microRNAs (miRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001265">SO:0001265</a>)</li>
    <li><strong>RNA, misc</strong> - non-protein coding genes that encode miscellaneous types of ncRNAs.</li>
    <li><strong>RNA, ribosomal</strong> - non-protein coding genes that encode ribosomal RNAs (rRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001637">SO:0001637</a>)</li>
    <li><strong>RNA, small nuclear</strong> - non-protein coding genes that encode small nuclear RNAs (snRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001268">SO:0001268</a>)</li>
    <li><strong>RNA, small nucleolar</strong> - non-protein coding genes that encode small nucleolar RNAs (snoRNAs) containing C/D or H/ACA box domains (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001267">SO:0001267</a>)</li>
    <li><strong>RNA, transfer</strong> - non-protein coding genes that encode transfer RNAs (tRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001272">SO:0001272</a>)</li>
    <li><strong>RNA, vault</strong> - non-protein coding genes that encode small transcripts of roughly 100 nucleotides with a conserved panhandle-like secondary structure, examples of which were originally identified in the vault complex (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002358">SO:0002358</a>)</li>
    <li><strong>RNA, Y</strong> - non-protein coding genes that encode RNAs found in the Ro ribonucleoprotein particle (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002359">SO:0002359</a>)</li>
    <li><strong>phenotype only</strong> - mapped phenotypes where the causative gene has not been identified (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001500">SO:0001500</a>)</li>
    <li><strong>pseudogene</strong> - genomic DNA sequences that are similar to protein-coding genes but do not encode a functional protein (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000336">SO:0000336</a>)</li>
    <li><strong>complex locus constituent</strong> - transcriptional unit that is part of a named complex locus</li>
    <li><strong>endogenous retrovirus</strong> - integrated retroviral elements that are transmitted through the germline (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000100">SO:0000100</a>)</li>
    <li><strong>fragile site</strong> - a heritable locus on a chromosome that is prone to DNA breakage (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002349">SO:0002349</a>)</li>
    <li><strong>immunoglobulin gene</strong> - gene segments that undergo somatic recombination to form heavy or light chain immunoglobulin genes (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000460">SO:0000460</a>). Also includes immunoglobulin gene segments with open reading frames that either cannot undergo somatic recombination, or encode a peptide that is not predicted to fold correctly; these are identified by inclusion of the term "non-functional" in the gene name.</li>
    <li><strong>immunoglobulin pseudogene</strong> - immunoglobulin gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002098">SO:0002098</a>)</li>
    <li><strong>readthrough</strong> - a naturally occurring transcript containing exonic sequence from two or more genes that can also be transcribed individually</li>
    <li><strong>region</strong> - extents of genomic sequence that contain one or more genes, also applied to non-gene areas that do not fall into other types (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000001">SO:0000001</a>)</li>
    <li><strong>T cell receptor gene</strong> - gene segments that undergo somatic recombination to form either alpha, beta, gamma or delta chain T cell receptor genes (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000460">SO:0000460</a>). Also includes T cell receptor gene segments with open reading frames that either cannot undergo somatic recombination, or encode a peptide that is not predicted to fold correctly; these are identified by inclusion of the term "non-functional" in the gene name.</li>
    <li><strong>T cell receptor pseudogene</strong> - T cell receptor gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0002099">SO:0002099</a>)</li>
    <li><strong>transposable element</strong> - a segment of repetitive DNA that can move, or retrotranspose, to new sites within the genome (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000101">SO:0000101</a>)</li>
    <li><strong>unknown</strong> - entries where the locus type is currently unknown</li>
    <li><strong>virus integration site</strong> - target sequence for the integration of viral DNA into the genome</li>
  </ul>
</div>
<div id="chr">
  <h3><a name="chr"></a>Chromosomal location</h3>
  <p>
    Indicates the cytogenetic location of the gene or region on the chromsome. In the absence of that information one of the following may be listed:
  </p>
  <ul>
    <li><strong>not on reference assembly</strong> - named gene is not annotated on the current version of the Genome Reference Consortium human reference assembly; may have been annotated on previous assembly versions or on a non-reference human assembly</li>
    <li><strong>unplaced</strong> - named gene is annotated on an unplaced/unlocalized scaffold of the human reference assembly</li>
    <li><strong>reserved</strong> - named gene has never been annotated on any human assembly</li>
  </ul>
  <p>
    We do not include "start and stop" genomic coordinates in our data because these often differ between annotations; instead we provide links out to annotation resources in the gene resources section of the symbol report."
  </p>
</div>
<div id="gene_group">
  <h3><a name="gene_group"></a>Gene groups</h3>
  <p>
    Links to HGNC-curated gene group pages. Each link is to the relevant gene group the gene has been assigned to, according to either sequence similarity or information from publications, specialist advisors for that group or other databases. Groups may be either structural or functional; note that a gene may belong to more than one group.
  </p>
</div>
<div id="cur_notes">
  <h3><a name="cur_notes"></a>Curator notes</h3>
  <p>
    This field contains additional information related to this entry that has been manually added by an HGNC curator.
  </p>
</div>
<div id="status">
  <h3><a name="status"></a>Symbol status</h3>
  <p>
    Status of the symbol report, which can be either "Approved" or "Entry Withdrawn".
  </p>
</div>
<div id="hcop">
  <h3><a name="hcop"></a>HCOP</h3>
  <p>
    A link to orthology search results for the gene in question from the HGNC Comparison of Orthology Predictions tool (<a href="/cgi-bin/hcop">HCOP</a>).
  </p>
</div>

<h2>All other symbol report data fields</h2>
<div id="spec_db">
  <h3><a name="spec_db"></a>Specialist resources</h3>
  <p>
    This section only appears on Symbol Reports if the gene in question is listed in an external database which is specific to certain classes of genes. A full list is provided here:
  </p>
  <ol>
    <li><a href="http://www.hcdm.org/">CD</a> - Human Cell Differentiation Antigens</li>
    <li><a href="http://expasy.org/enzyme/">Enzyme Commission (EC)</a> - a repository of information relative to the nomenclature of enzymes</li>
    <li><a href="http://homeodb.zoo.ox.ac.uk/">HomeoDB</a> - a database of homeobox gene diversity</li>
    <li><a href="http://genome.weizmann.ac.il/horde/">HORDE</a> - Human Olfactory Receptor Data Exploratorium</li>
    <li><a href="http://www.interfil.org/index.php">Human Intermediate Filament Database</a> - information on intermediate filament genes</li>
    <li><a href="http://www.imgt.org/IMGT_GENE-DB/GENElect?livret=0">IMGT/GENE-DB</a> - immunoglobulin and T cell receptor gene nomenclature database hosted at the <a href="http://www.imgt.org/">ImMunoGeneTics information system</a></li>
    <li><a href="http://www.guidetopharmacology.org/">IUPHAR/BPS Guide to PHARMACOLOGY</a> - An expert-driven guide to pharmacological targets and the substances that act on them.</li>
    <li><a href="http://www.kazusa.or.jp/huge/">KIAA/HUGE</a> - a database of Human Unidentified Gene-Encoded Large Proteins analysed by the Kazusa Human cDNA project</li>
    <li><a href="http://mamit-trna.u-strasbg.fr/">Mamit-tRNAdb</a> - a compilation of mammalian mitochondrial tRNAs genes</li>
    <li><a href="https://www.ebi.ac.uk/merops/">MEROPS</a> - an information resource for peptidases</li>
    <li><a href="http://www.mirbase.org/">miRBase</a> - a searchable database of published miRNA sequences and annotation</li>
    <li><a href="http://www.pseudogene.org/">Pseudogene.org</a> - a database of identified pseudogenes</li>
    <li><a href="https://www-snorna.biotoul.fr/">snoRNABase</a> - a comprehensive database of human snoRNAs</li>
    <li><a href="http://www.bioparadigms.org/slc/intro.htm" title="BioParadigms SLC tables">BioParadigms SLC tables</a> provides the latest up-to-date information on the SLC families and their members.</li>
    <li><a href="https://lncipedia.org/">LNCipedia</a> - a comprehensive compendium of human long non-coding RNAs.</li>
    <li><a href="http://www.lncrnadb.org/">ncRNAdb</a> - a database that provides comprehensive annotations of eukaryotic long non-coding RNAs. Resource is no longer available.</li>
    <li><a href="http://gtrnadb.ucsc.edu">GtRNAdb</a> - a database that contains tRNA gene predictions made by tRNAscan-SE on complete or nearly complete genomes.</li>
  </ol>
</div>
<div id="homologs">
  <h3><a name="homologs"></a>Orthologs from selected species</h3>
  <p>
     This section contains links to orthologs of the gene in selected species. The table contains the following:
  </p>
  <ol>
    <li>mouse orthologs that link to the <a href="http://www.informatics.jax.org/">Mouse Genome Informatics</a> resource. Mouse gene symbols are approved by the <a name="mgnc"></a>Mouse Genomic Nomenclature Committee (<a href="http://www.informatics.jax.org/mgihome/nomen/">MGNC</a>).</li>
    <li>rat ortholog that link to the <a href="http://rgd.mcw.edu/">Rat Genome Database</a>. Rat gene symbols are approved by the Rat Genome and Nomenclature Committee (<a href="http://rgd.mcw.edu/nomen/nomen.shtml">RGNC</a>).</li>
    <li>Other vertebrate orthologs named by the <a href="/vgnc">Vertebrate Gene Nomenclature Committee (VGNC)</a>. VGNC is responsible for assigning standardized names to genes in vertebrate species that currently lack a nomenclature committee.</li>
  </ol>
</div>
<div id="sequences">
  <h3><a name="sequences"></a>Nucleotide resources</h3>
  <p>
    A list of links to nucleotide sequences associated with the gene. Links are to the following nucleotide resources:
  </p>
  <ol>
    <li><a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">Matched Annotation from NCBI and EMBL-EBI (MANE)</a> is a collaboration between the National Center for Biotechnology Information (NCBI) and the European Molecular Biology Laboratories-European Bioinformatics Institute (EMBL-EBI). The goal of this project is to provide a minimal set of matching RefSeq and Ensembl transcripts of human protein-coding genes, where the transcripts from a matched pair are identical (5’ UTR, coding region and 3’ UTR), but retain their respective identifiers. Currently we only display the MANE select (i.e One high-quality representative transcript per protein-coding gene that is well-supported by experimental data and represents the biology of the gene) transcripts on our symbol reports.</li>
    <li><a href="https://www.ncbi.nlm.nih.gov/genbank/">GenBank</a>/<a href="https://www.ebi.ac.uk/ena/">ENA</a>/<a href="http://www.ddbj.nig.ac.jp/">DDBJ</a> sequence accession records. Links are to sequence accessions curated by members of the HGNC. Note that representative accessions are curated; a full list is not provided for each gene. The user is given a choice of all three sequence databases links at which they may view the sequence accession.</li>
    <li><a href="https://www.ncbi.nlm.nih.gov/RefSeq/">RefSeq</a> the Reference Sequence (RefSeq) identifier for that entry, provided by the NCBI. As we do not aim to curate all variants of a gene only one selected RefSeq is displayed per gene report. RefSeq aims to provide a comprehensive, integrated, non-redundant set of sequences, including genomic DNA, transcript (RNA), and protein products. RefSeq identifiers are designed to provide a stable reference for gene identification and characterization, mutation analysis, expression studies, polymorphism discovery, and comparative analyses.</li>
    <li><a href="https://www.ncbi.nlm.nih.gov/CCDS/CcdsBrowse.cgi">CCDS</a> the consensus CDS (CCDS) sequence for the gene. The CCDS project is a collaborative effort to identify a core set of human and mouse protein coding regions that are consistently annotated and of high quality. The long term goal is to support convergence towards a standard set of gene annotations.</li>
  </ol>
</div>
<div id="gene">
  <h3><a name="gene"></a>Gene resources</h3>
  <p>
    Provides links to external pages dedicated to information on the gene and to genome browsers. Links are to the following pages:
  </p>
  <ol>
    <li>The <a href="https://www.ncbi.nlm.nih.gov/gene/">NCBI Gene</a> page at the NCBI provides curated sequence and descriptive information about genetic loci including official nomenclature, aliases, sequence accessions, phenotypes, EC numbers, MIM numbers, UniGene clusters, homology, map locations, and related web sites. There is also a link to the gene annotation at the <a href="https://www.ncbi.nlm.nih.gov/projects/sviewer/">NCBI Sequence Viewer</a>, the graphical display for the NCBI Nucleotide and Protein databases.</li>
    <li>The <a href="https://www.ensembl.org/">Ensembl</a> Gene View displays data associated at the gene level such as orthologs, paralogs, regulatory regions and splice variants. There is a link to the gene annotation at the <a href="https://www.ensembl.org/index.html">Ensembl Genome Browser</a>.</li>
    <li>The <a href="http://genome.ucsc.edu/">UCSC</a> gene page provides information on the gene model and links to related tools and databases. There is also a link to the annotation at the <a href="http://genome.ucsc.edu/cgi-bin/hgGateway">UCSC Genome Browser</a>.</li>
    <li>The primary mission of the <a href="https://www.alliancegenome.org/">Alliance of Genome Resources</a> (AGR) is to develop and maintain sustainable genome information resources that facilitate the use of diverse model organisms in understanding the genetic and genomic basis of human biology, health and disease. The HGNC will link to the Human gene page at the AGR via HGNC ID if such a page exists.</li>
  </ol>
</div>
<div id="protein">
  <h3><a name="protein"></a>Protein resources</h3>
  <p>
    Information on proteins encoded by the gene in question.
  </p>
  <h4>UniProt/SwissProt</h4>
  <p>
    Links are made via UniProt protein accessions. There are four possible links that we have created via the SwissProt accession:
  </p>
  <ol>
    <li>The <a href="http://www.uniprot.org/">UniProt</a> page for the encoded gene protein product. The UniProt Protein Knowledgebase is a curated protein sequence database that provides a high level of annotation, a minimal level of redundancy and high level of integration with other databases. We do not map to TrEMBL entries within UniProt, only to Swiss-Prot entries as these are manually annotated and reviewed.</li>
    <li>The <a href="https://www.ebi.ac.uk/interpro/">InterPro</a> page mapped to the displayed UniProt protein accession. InterPro is an integrated database of predictive protein "signatures" used for the classification and automatic annotation of proteins and genomes.</li>
    <li>The <a href="https://www.ebi.ac.uk/pdbe/">PDBe</a> page mapped to the displayed UniProt accession. PDBe is a founding member of the Worldwide Protein Data Bank which collects, organises and disseminates data on biological macromolecular structures.</li>
    <li>The <a href="http://www.reactome.org/ReactomeGWT/entrypoint.html">Reactome</a> protein-level page mapped to the displayed UniProt protein accession. Reactome is an manually curated and peer-reviewed pathway database.</li>
  </ol>
  <h4>AlphaFold</h4>
  <p>AlphaFold DB provides open access to protein structure predictions. In this section we display the AlphaFold accession and link to the resource using the UniProt/SwissProt accession which we obtained from AlphaFold. We only link to the SwissProt/reviewed protein structure predictions.</p>
</div>
<div id="clinical">
  <h3><a name="clinical"></a>Clinical resources</h3>
  <p>
    Provides links to associated phenotypes, diseases and mutations associated with the gene. If the gene has no links to related clinical resources this section is not shown. Possible links are as follows:
  </p>
  <ol>
    <li><a href="http://www.omim.org/">OMIM</a> - links to the Online Mendelian Inheritance in Man page for the gene. OMIM is described as a catalog of human genes and genetic phenotypes containing textual information, and links to MEDLINE, sequence records in the Entrez system, and additional related resources.</li>
    <li><a href="http://www.hgvs.org/dblist/glsdb.html">LSDB</a> - links to Locus Specific Mutation Databases. These databases list both published and unpublished mutations reported on a gene-by-gene basis. The full name of the database is provided for each link.</li>
    <li><a href="https://ghr.nlm.nih.gov/">Genetics Home Reference</a> - provides consumer-friendly information about the effects of genetic variation on human health.</li>
    <li><a href="http://www.orpha.net/">Orphanet</a> - the portal for rare diseases and orphan drugs. Links go to a gene-based page with all associated rare diseases listed.</li>
    <li><a href="https://www.deciphergenomics.org/">Decipher</a> - a database of submicroscopic chromosomal imbalance. Links are to gene-level pages with associated mutations and syndromes listed.</li>
    <li><a href="http://www.sanger.ac.uk/genetics/CGP/cosmic/">COSMIC</a> - the catalogue of somatic mutations in cancer. Gene-level COSMIC reports list all curated references, clinical studies and samples with mutations in cancer.</li>
    <li><a href="http://www.lrg-sequence.org/">LRG</a> - a link to a Locus Reference Genomic (LRG) record that contains stable genomic and transcript reference sequences for reporting variants with clinical implications. LRGs are manually curated, have permanent identifiers and core content that never changes.</li>
    <li><a href="https://www.ncbi.nlm.nih.gov/gtr">Genetic Testing Registry</a> - the Genetic Testing Registry (GTR) provides a central location for voluntary submission of genetic test information by providers. The scope includes the test's purpose, methodology, validity, evidence of the test's usefulness, and laboratory contacts and credentials.</li>
    <li><a href="https://thegencc.org/">GenCC</a> - the gene curation coalition. The Gene Curation Coalition brings together groups engaged in the evaluation of gene-disease validity with a willingness to share data publicly, to develop consistent terminology for gene curation activities and to facilitate the consistent assessment of genes that have been reported in association with disease. In the gene symbol report we display the HGNC ID that is used to identify a record within the <a href="https://search.thegencc.org/">GenCC database</a> and the link attached to the ID will take you to the gene page within the GenCC's database.</li>
  </ol>
</div>
<div id="references">
  <h3><a name="references"></a>References</h3>
  <p>
    Displays the title, (first) author, journal information and links to <a href="https://www.ncbi.nlm.nih.gov/pubmed/">PubMed</a> and <a href="http://europepmc.org">Europe PubMed Central</a>. The abstract and full list of authors can also be viewed by clicking on the '+' icon next to the links. This section aims to reference a limited number of key papers that describe the gene and/or its products, or are particularly relevant to its nomenclature and/or function; it does not aim to be an exhaustive bibliography.
  </p>
</div>
<div id="other_db">
  <h3><a name="other_db"></a>Other resources</h3>
  <p>
    Links to other external resources that provide useful information on the gene. The links are only present for databases that have entries specific to the gene in question. Here is a list of these resources:
  </p>
  <ol>
    <li><a href="http://www.biogps.org/">BioGPS</a> - A customizable and extensible portal for aggregating gene and protein information.</li>
    <li><a href="http://www.genatlas.org/">GENATLAS</a> - links to the GENATLAS: GENE database pages. These pages contain information relevant to gene mapping, gene products and genetic diseases.</li>
    <li><a href="http://www.genecards.org/">GeneCards</a> - provides concise genomic related information on human genes.</li>
    <li><a href="http://www.gopubmed.org/">GOPubMed</a> - links to a search of the GOPubMed literature search engine with the approved symbol for the gene. GOPubMed provides several different results display options, including listing references by year, MeSH term, GO term or researcher.</li>
    <!-- <li><a href="http://www.h-invitational.jp/hinv/ahg-db/index.jsp">H-InvDB</a> - links to the Locus view page of the H-Invitational Database. The H-InvDB contains gene annotation models and information on gene expression, gene products and related diseases.</li> -->
    <li><a href="https://www.ebi.ac.uk/QuickGO/">QuickGO</a> - links to a list of all Gene Ontology (GO) terms annotated for the gene product. GO terms are controlled vocabulary terms that describe the gene product characteristics. GO terms are mapped via QuickGO to the UniProt protein accession.</li>
    <li><a href="http://www.wikigenes.org/">WikiGenes</a> - gene-based pages that combine information curated by scientists in a "wiki" format with sentences mined automatically from the literature.</li>
  </ol>
</div>
