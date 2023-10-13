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
Each gene with an approved VGNC symbol has its own Symbol Report that contains our manually curated data and links to other external biomedical resources.  The VGNC "core data" is displayed at the top of the page in a separate box and presents the approved nomenclature, the unique VGNC ID number, aliases, previous nomenclature, locus type, chromosomal location and gene group. The table below the VGNC "core data" provides links to external resources such as homologs in other species, gene resources, protein resources, and publications.
</p>

<h2>Tags</h2>
<div id="symbols">
  <p>
    <tag label="'Curated'" style="background-color: #fde9b2; padding: 2px; padding-bottom: 5px; border-radius: .25em;"><span class="label" style="color: #454545"><i class="fa fa-tag"></i> Curated</span></tag> - Where links to external resources have been manually curated by a member of the VGNC.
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
    The official gene symbol approved by the VGNC, which is typically a short form of the gene name. Symbols are approved in accordance with the Guidelines for Human Gene Nomenclature (please refer to the <a href="https://www.genenames.org/about/guidelines">guidelines</a> page on the HGNC website).
  </p>
</div>
<div id="app_name">
  <h3><a name="app_name"></a>Approved name</h3>
  <p>
    The full gene name approved by the VGNC; corresponds to the approved symbol above.
  </p>
</div>
<div id="vgnc_id">
  <h3>
    <a name="vgnc_id"></a>VGNC ID
  </h3>
  <p>
    A unique ID provided by the VGNC for each gene with an approved symbol. IDs are of the format VGNC:n, where n is a unique number. VGNC IDs remain stable even if a name or symbol changes.
  </p>
</div>
<div id="display_species">
  <h3>
    <a name="display_species"></a>Species
  </h3>
  <p>
   The Genbank common name for the species this gene belongs to as assigned by the <a href="http://www.ncbi.nlm.nih.gov/Taxonomy/taxonomyhome.html">NCBI</a>.
  </p>
</div>
<div id="taxon_id">
  <h3>
    <a name="taxon_id"></a>Taxonomy ID
  </h3>
  <p>
   The taxonomy identitifier for this species this gene belongs to. This taxon ID is taken from the <a href="http://www.ncbi.nlm.nih.gov/Taxonomy/taxonomyhome.html/">NCBI taxonomy browser</a>.
  </p>
</div>
<div id="prev_syms">
  <h3>
    <a name="prev_syms"></a>Previous symbols
  </h3>
  <p>
    This field displays any symbols that were previously VGNC-approved nomenclature.
  </p>
</div>
<div id="prev_names">
  <h3>
    <a name="prev_names"></a>Previous names
  </h3>
  <p>
    This field displays any names that were previously VGNC-approved nomenclature.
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
    Specifies the genetic class of each gene entry. All VGNC locus types are listed below:
  </p>
  <ul>
    <li><strong>gene with protein product</strong> - protein-coding genes (the protein may be predicted and of unknown function) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001217">SO:0001217</a>)</li>
    <li><strong>RNA, cluster</strong> - region containing a cluster of small non-coding RNA genes</li>
    <li><strong>RNA, long non-coding</strong> - non-protein coding genes that encode long non-coding RNAs (lncRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001877">SO:0001877</a>); these are at least 200 nt in length. Subtypes include intergenic (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001463">SO:0001463</a>), intronic (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001903">SO:0001903</a>) and antisense (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001904">SO:0001904</a>).</li>
    <li><strong>RNA, micro</strong> - non-protein coding genes that encode microRNAs (miRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001265">SO:0001265</a>)</li>
    <li><strong>RNA, ribosomal</strong> - non-protein coding genes that encode ribosomal RNAs (rRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001637">SO:0001637</a>)</li>
    <li><strong>RNA, small nuclear</strong> - non-protein coding genes that encode small nuclear RNAs (snRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001268">SO:0001268</a>)</li>
    <li><strong>RNA, small nucleolar</strong> - non-protein coding genes that encode small nucleolar RNAs (snoRNAs) containing C/D or H/ACA box domains (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001267">SO:0001267</a>)</li>
    <li><strong>RNA, small cytoplasmic</strong> - non-protein coding genes that encode small cytoplasmic RNAs (scRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001266">SO:0001266</a>)</li>
    <li><strong>RNA, transfer</strong> - non-protein coding genes that encode transfer RNAs (tRNAs) (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0001272">SO:0001272</a>)</li>
    <li><strong>RNA, small misc</strong> - non-protein coding genes that encode miscellaneous types of small ncRNAs, such as vault (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000404">SO:0000404</a>) and Y (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000405">SO:0000405</a>) RNA genes</li>
    <li><strong>pseudogene</strong> - genomic DNA sequences that are similar to protein-coding genes but do not encode a functional protein (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000336">SO:0000336</a>)</li>
    <li><strong>complex locus constituent</strong> - transcriptional unit that is part of a named complex locus</li>
    <li><strong>endogenous retrovirus</strong> - integrated retroviral elements that are transmitted through the germline (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000100">SO:0000100</a>)</li>
    <li><strong>fragile site</strong> - a heritable locus on a chromosome that is prone to DNA breakage</li>
    <li><strong>immunoglobulin gene</strong> - gene segments that undergo somatic recombination to form heavy or light chain immunoglobulin genes (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000460">SO:0000460</a>). Also includes immunoglobulin gene segments with open reading frames that either cannot undergo somatic recombination, or encode a peptide that is not predicted to fold correctly; these are identified by inclusion of the term "non-functional" in the gene name.</li>
    <li><strong>immunoglobulin pseudogene</strong> - immunoglobulin gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><strong>protocadherin</strong> - gene segments that constitute the three clustered protocadherins (alpha, beta and gamma)</li>
    <li><strong>readthrough</strong> - a naturally occurring transcript containing coding sequence from two or more genes that can also be transcribed individually</li>
    <li><strong>region</strong> - extents of genomic sequence that contain one or more genes, also applied to non-gene areas that do not fall into other types</li>
    <li><strong>T cell receptor gene</strong> - gene segments that undergo somatic recombination to form either alpha, beta, gamma or delta chain T cell receptor genes (<a href="http://www.sequenceontology.org/browser/current_svn/term/SO:0000460">SO:0000460</a>). Also includes T cell receptor gene segments with open reading frames that either cannot undergo somatic recombination, or encode a peptide that is not predicted to fold correctly; these are identified by inclusion of the term "non-functional" in the gene name.</li>
    <li><strong>T cell receptor pseudogene</strong> - T cell receptor gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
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
</div>
<div id="gene_group">
  <h3><a name="gene_group"></a>Gene groups</h3>
  <p>
    Links to VGNC-curated gene group pages. Each link is to the relevant gene group the gene has been assigned to, according to either sequence similarity or information from publications, specialist advisors for that group or other databases. Groups may be either structural or functional; note that a gene may belong to more than one group.
  </p>
</div>
<div id="status">
  <h3><a name="status"></a>Symbol status</h3>
  <p>
    Status of the symbol report, which can be either "Approved" or "Entry Withdrawn".
  </p>
</div>

<h2>All other symbol report data fields</h2>
<div id="spec_db">
  <h3><a name="spec_db"></a>Specialist resources</h3>
  <p>
    This section only appears on Symbol Reports if the gene in question is listed in an external database which is specific to certain classes of   genes. A full list is provided here:
  </p>
  <ol>
    <li><a href="http://genome.weizmann.ac.il/horde/">HORDE</a> - Human Olfactory Receptor Data Exploratorium</li>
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
  </ol>
</div>
<div id="homologs">
  <h3><a name="homologs"></a>Orthologs from selected species</h3>
  <p>
     This section contains links to orthologs of the gene in selected species. The table contains the following:
  </p>
  <ol>
    <li>Human orthologs that link to the <a href="http://www.genenames.org/">HGNC</a> resource. Human gene symbols are approved by the <a name="hgnc"></a>HUGO Genomic Nomenclature Committee (<a href="http://www.informatics.jax.org/mgihome/nomen/">HGNC</a>).</li>
    <li>Other vertebrate orthologs named by the <a href="https//vertebrate.genenames.org">Vertebrate Gene Nomenclature Committee (VGNC)</a>.</li>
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
  </ol>
</div>
<div id="protein">
  <h3><a name="protein"></a>Protein resources</h3>
  <p>
    Information on proteins encoded by the gene in question. Links are made via UniProt protein accessions. There are four possible links per Symbol Report:
  </p>
  <ol>
    <li>The <a href="http://www.uniprot.org/">UniProt</a> page for the encoded gene protein product. The UniProt Protein Knowledgebase is a curated protein sequence database that provides a high level of annotation, a minimal level of redundancy and high level of integration with other databases. We do not map to TrEMBL entries within UniProt, only to Swiss-Prot entries as these are manually annotated and reviewed.</li>
    <li>The <a href="https://www.ebi.ac.uk/interpro/">InterPro</a> page mapped to the displayed UniProt protein accession. InterPro is an integrated database of predictive protein "signatures" used for the classification and automatic annotation of proteins and genomes.</li>
    <li>The <a href="https://www.ebi.ac.uk/pdbe/">PDBe</a> page mapped to the displayed UniProt accession. PDBe is a founding member of the Worldwide Protein Data Bank which collects, organises and disseminates data on biological macromolecular structures.</li>
    <li>The <a href="http://www.reactome.org/ReactomeGWT/entrypoint.html">Reactome</a> protein-level page mapped to the displayed UniProt protein accession. Reactome is an manually curated and peer-reviewed pathway database.</li>
  </ol>
</div>
<div id="references">
  <h3><a name="references"></a>References</h3>
  <p>
    Displays the title, (first) author, journal information and links to <a href="https://www.ncbi.nlm.nih.gov/pubmed/">PubMed</a> and <a href="http://europepmc.org">Europe PubMed Central</a>. The abstract and full list of authors can also be viewed by clicking on the '+' icon next to the links. This section aims to reference a limited number of key papers that describe the gene and/or its products, or are particularly relevant to its nomenclature and/or function; it does not aim to be an exhaustive bibliography.
  </p>
</div>

