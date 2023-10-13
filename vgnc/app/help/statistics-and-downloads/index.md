---
layout:     default
title:      Statistics & downloads help
date:       2016-07-21
mod_date:   Thursday, July 21, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

<h2>Statistics &amp; files</h2>
<p>The <a href="/download/statistics-and-files">Statistics &amp; downloads</a> page contains tables with breakdown statistics by locus group and locus type of the number of approved symbol reports we have within the database. The tables also contain icons shown below, which enable users to download the data in text (tsv) or JSON format. </p>
<p>The icons are as follows:</p>
<ul>
 <li><img src="/img/icon/file/txt-file.svg" alt="text file" style="border: 0px;" class="file-icon">&nbsp;Tab delimited text file. Multple valued fields are double quoted and delimited by | within the quotes. The format of the file should be easily viewable within a spreadsheet application such as excel.</li>
 <li><img src="/img/icon/file/json-file.svg" class="file-icon" alt="json file" style="border: 0px;">&nbsp;JSON text file (no indentation or white space). Intended for loading into a JSON parser within a script or program</li>
 <li><img src="/img/icon/file/edit-file.svg" class="file-icon" alt="customized download file" style="border: 0px;">&nbsp;Link to the Custom downloads page for the locus type/group where users can specify exactly what data they wish to download.</li>
</ul>
<p>Above the tables there is a drop down menus that allow you to select a specific chromosome which will change the table statistics to show the data for the selected chromosome.</p>
<p>Beneath the tables we also have text (tsv) and JSON files for our complete VGNC dataset, our gene groups dataset and our locus specific database links set.</p>

<h2 id="Fields_within_the_tsv_and_JSON_files">Fields within the tsv and JSON files</h2>
<dl class="group-spaced">
  <dt>taxon_id</dt>
  <dd><a href="/help/symbol-report#taxon_id" target="_blank">Taxon ID</a>. The taxonomy identitifier for the species the gene belongs to. This taxon ID is taken from the <a href="http://www.ncbi.nlm.nih.gov/Taxonomy/taxonomyhome.html/">NCBI taxonomy browser</a>.</dd>
  
  <dt>vgnc_id</dt>
  <dd><a href="/help/symbol-report#vgnc_id" target="_blank">VGNC ID</a>. A unique ID created by the VGNC for every approved symbol.</dd>

  <dt>symbol</dt>
  <dd>The VGNC approved gene symbol. Equates to the "<a href="/help/symbol-report#app_sym" target="_blank">Approved symbol</a>" field within the gene symbol report.</dd>

  <dt>name</dt>
  <dd>VGNC approved name for the gene. Equates to the "<a href="/help/symbol-report#app_name" target="_blank">Approved name</a>" field within the gene symbol report.</dd>

  <dt>locus_group</dt>
  <dd>A group name for a set of related locus types as defined by the VGNC (e.g. pseudogene).</dd>

  <dt>locus_type</dt>
  <dd>The <a href="/help/symbol-report#locus_type" target="_blank">locus type</a> as set by the VGNC.</dd>

  <dt>status</dt>
  <dd>Status of the symbol report, which can be either "Approved" or "Entry Withdrawn".</dd>

  <dt>location</dt>
  <dd>Cytogenetic location of the gene (e.g. 2q34).</dd>

  <dt>location_sortable</dt>
  <dd>Same as "location" but single digit chromosomes are prefixed with a 0 enabling them to be sorted in correct numerical order (e.g. 02q34).</dd>

  <dt>alias_symbol</dt>
  <dd>Other symbols used to refer to this gene as seen in the "<a href="/help/symbol-report#alias_syms" target="_blank">Alias symbols</a>" field in the gene symbol report.</dd>

  <dt>alias_name</dt>
  <dd>Other names used to refer to this gene as seen in the "<a href="/help/symbol-report#alias_names" target="_blank">Alias names</a>" field in the gene symbol report.</dd>

  <dt>prev_symbol</dt>
  <dd>Gene symbols previously approved by the VGNC for this gene. Equates to the "<a href="/help/symbol-report#prev_syms" target="_blank">Previous symbols</a>" field within the gene symbol report.</dd>

  <dt>prev_name</dt>
  <dd>Gene names previously approved by the VGNC for this gene. Equates to the "<a href="/help/symbol-report#prev_names" target="_blank">Previous names</a>" field within the gene symbol report.</dd>

  <dt>gene_group</dt>
  <dd>The <a href="/help/genegroup#group_name_root" target="_blank">gene group name</a> as set by the VGNC and seen at the top of the gene group reports.</dd>
  
  <dt>gene_group_id</dt>
  <dd>ID used to designate a gene group the gene has been assigned to.</dd>

  <dt>date_approved_reserved</dt>
  <dd>The date the entry was first approved.</dd>

  <dt>date_symbol_changed</dt>
  <dd>The date the <a href="/help/symbol-report#app_sym" target="_blank">approved symbol</a> was last changed.</dd>

  <dt>date_name_changed</dt>
  <dd>The date the <a href="/help/symbol-report#app_name" target="_blank">approved name</a> was last changed.</dd>

  <dt>date_modified</dt>
  <dd>Date the entry was last modified.</dd>

  <dt>ensembl_gene_id</dt>
  <dd><a href="https://www.ensembl.org/">Ensembl</a> gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>

  <dt>ncbi_id</dt>
  <dd><a href="https://www.ncbi.nlm.nih.gov/gene">NCBI gene</a> ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>
  
  <dt>uniprot_ids</dt>
  <dd><a href="http://www.uniprot.org/">UniProt</a> protein accession. Found within the "<a href="/help/symbol-report#protein" target="_blank">Protein resource</a>" section of the gene symbol report.</dd>

  <dt>pubmed_id</dt>
  <dd><a href="https://www.ncbi.nlm.nih.gov/pubmed">Pubmed</a> and <a href="http://europepmc.org/">Europe Pubmed Central</a> PMID(s).</dd>

  <dt>bgd_id</dt>
  <dd>Symbol used within the&nbsp;<a href="https://bovinegenome.elsiklab.missouri.edu/">Bovine Genome Database</a>&nbsp;for the gene</dd>
  
  <dt>horde_id</dt>
  <dd>Symbol used within&nbsp;<a href="http://genome.weizmann.ac.il/horde/">HORDE</a>&nbsp;for the gene</dd>
  
  <dt>hgnc_orthologs</dt>
  <dd><a href="https://www.genenames.org">HGNC</a> database IDs. Found within the "<a href="/help/symbol-report#homologs" target="_blank">Orthologs</a>" section of the gene symbol report.</dd>

</dl>

