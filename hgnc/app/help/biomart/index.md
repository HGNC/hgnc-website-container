---
layout: default
title: BioMart help
date: 2016-07-19
mod_date: Tuesday, July 19, 2016
author: Kristian Gray
editor: Kristian Gray
published: true
---

<p>
  The <a href="http://biomart.genenames.org">HGNC BioMart</a> application allows users to create customised data tables without the need for any programming knowledge by interacting with a form to filter the data and select the columns/attributes they want within the table. This page details how to interact with the BioMart Mart form and provides definitions of the filters and attributes.
</p>

<h2>BioMart overview &amp; project</h2>
<p>BioMart is a generic data management system which offers a range of advanced query interfaces and administration tools.</p>
<p>The system comes with built-in support for query-optimisation and database federation. BioMart provides users with the ability to conduct fast, powerful queries using either web, graphical, or text based applications, or programatically using web service or software libraries written in Perl and Java. For data providers, the system simplifies the task of integrating their own data with other datasets hosted on the network.</p>
<p>All the software, including an easy to install BioMart website, is available for local installation. BioMart software is completely Open Source, licensed under the LGPL, and freely available to anyone without restrictions.</p>
<p>For more information about the BioMart project and to download the code visit the <a href="http://www.biomart.org">BioMart</a> site.</p>

<h2>HGNC Marts</h2>
<p>The <a href="http://biomart.genenames.org">HGNC BioMart homepage</a> provide a list of HGNC Marts that are available to use. By clicking on a Mart name the user will be taken to a mart form for the dataset of choice. So far we have two marts to choose from, a gene mart for gene symbol centric data and a family mart for the gene group centric data.</p>
<p>All the mart forms have the same template where the form is split into three parts, Datasets, Filters and Attributes.</p>
<h3>Datasets</h3>
<p>The datasets part of the mart form is for the user to select the database and the dataset they would like to query and download. The HGNC only have one database and so the database dropdown can be ignored.&nbsp;If the user has entered the site via the HGNC BioMart homepage the user will not have to change the dataset. However if the user has changed their mind and want to download data from another dataset the user can select a different dataset using the "Datasets" dropdown box which will change the form. As we have already mentioned we have two datasets to choose from so far, the gene dataset and the family/group dataset.</p>
<h3>Filters</h3>
<p>The filters section is an area for the user to filter the data by the provided fields. There are several types of filter for the user to interact with, the most common type being the text input filter. The filters are split into subsections, according to the type of field/data they filter. Filters are not required for a BioMart search. If a user wants to select attributes for all the data in the dataset they should ignore this section of the form.</p>
<dl>
 <dt>Text input filters</dt>
 <dd>Text input filters usually allow the user to add a wildcard "%" symbol to allow BioMart to search the field for data that is like the filter query. Text input filters have [wildcard = %] displayed in the label if wildcards are allowed.</dd>
 <dt>Select box filters</dt>
 <dd>Select box filters are easy to use in that all the user has to do is click on the filter and select the value to filter by. By default the filter will say "-- Select --" and by leaving it like this BioMart will ignore the filter.</dd>
 <dt>Multiple select filters</dt>
 <dd>Multiple select filters are scroll boxes that contain many values per line. To filter by a particular value the user can click on that value. If the user would like to filter on many values, a user using a windows computer should hold down the control (ctrl) key and click on another value. Mac users need to hold down the command (cmd) key instead.</dd>
 <dt>Bulk upload filters</dt>
 <dd>Our Mart forms also have bulk upload filters. The user first selects the field in which they would like to query multiple time by selecting a value within the drop down select box. The user can then place their values within the text area box or click the "upload file" link to select a file which contains the query values. All of the values have to be of the type selected within the drop down (i.e a user cannot provide a file or type in values that contain mixed ID/symbol/accession types).</dd>
</dl>
<h4>Gene filters</h4>
<dl class="group-spaced">
 <dt>HGNC data filter</dt>
 <dd>
 <div id="FILTER-hgnc_gene__approved_symbol_1010_text">
  <dl>
   <dt><a name="FILTER-hgnc_gene__approved_symbol_1010_text"></a>Approved symbol</dt>
   <dd><span>The official gene symbol that has been approved by the HGNC and is publicly available. Symbols are approved based on specific&nbsp;</span><a href="/about/guidelines/">HGNC nomenclature guidelines</a><span>. In the HTML results page this ID links to the HGNC Symbol Report for that gene.</span></dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__approved_name_1010">
  <dl>
   <dt><a name="FILTER-hgnc_gene__approved_name_1010"></a>Approved name</dt>
   <dd><span>The official gene name that has been approved by the HGNC and is publicly available. Names are approved based on specific&nbsp;</span><a href="/about/guidelines/">HGNC nomenclature guidelines</a><span>.</span></dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__hgnc_alias_symbol__alias_symbol_108_text">
  <dl>
   <dt><a name="FILTER-hgnc_gene__hgnc_alias_symbol__alias_symbol_108_text"></a>Alias gene symbol</dt>
   <dd><span>Other symbols used to refer to this gene.</span></dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__hgnc_alias_name__alias_name_107">
  <dl>
   <dt><a name="FILTER-hgnc_gene__hgnc_alias_name__alias_name_107"></a>Alias name</dt>
   <dd><span>Other names used to refer to this gene.</span></dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__hgnc_previous_symbol__previous_symbol_1012_text">
  <dl>
   <dt><a name="FILTER-hgnc_gene__hgnc_previous_symbol__previous_symbol_1012_text"></a>Previous HGNC symbol</dt>
   <dd><span>Symbols previously approved by the HGNC for this gene.</span></dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__hgnc_previous_name__previous_name_1011">
  <dl>
   <dt><a name="FILTER-hgnc_gene__hgnc_previous_name__previous_name_1011"></a>Previous HGNC name</dt>
   <dd><span>Gene names previously approved by the HGNC for this gene.</span></dd>
  </dl>
 </div>
 <div id="FILTER-bool_list">
  <dl>
   <dt><a name="FILTER-bool_list"></a>Filter by genes...</dt>
   <dd>This filter allows the user to remove rows from the results table for genes that do not have a value within a selected field.&nbsp;</dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__status_1010">
  <dl>
   <dt><a name="FILTER-hgnc_gene__status_1010"></a>Status</dt>
   <dd>Indicates whether the gene is classified as:
   <ul>
    <li><em>Approved</em>&nbsp;- these genes have HGNC-approved gene symbols</li>
    <li><em>Entry withdrawn</em>&nbsp;- these previously approved genes are no longer thought to exist</li>
    <li><em>Symbol withdrawn</em>&nbsp;- a previously approved record that has since been merged into a another record</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__locus_group_1010">
  <dl>
   <dt><a name="FILTER-hgnc_gene__locus_group_1010"></a>Locus group</dt>
   <dd>Groups&nbsp;<a href="/help/symbol-report#locus_type">locus types</a>&nbsp;together into related sets. Below is a list of groups and the locus types within the group:
   <ul>
    <li><em>protein-coding gene</em>&nbsp;- contains the "gene with protein product" locus type</li>
    <li><em>non-coding RNA</em>&nbsp;- contains the following locus types:
    <ul>
     <li>RNA, cluster</li>
     <li>RNA, long non-coding</li>
     <li>RNA, micro</li>
     <li>RNA, ribosomal</li>
     <li>RNA, small cytoplasmic</li>
     <li>RNA, small misc</li>
     <li>RNA, small nuclear</li>
     <li>RNA, small nucleolar</li>
     <li>RNA, transfer</li>
    </ul>
    </li>
    <li><em>pseudogene</em>&nbsp;- contains the following types:
    <ul>
     <li>immunoglobulin pseudogene</li>
     <li>pseudogene</li>
     <li>T cell receptor pseudogene</li>
    </ul>
    </li>
    <li><em>phenotype</em>&nbsp;- contains the "phenotype only" locus type</li>
    <li><em>other</em>&nbsp;- contains the following types:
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
    <li><em>withdrawn</em>&nbsp;- contains the "withdrawn" locus type only</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__locus_type_1010">
  <dl>
   <dt><a name="FILTER-hgnc_gene__locus_type_1010"></a>Locus type</dt>
   <dd>Specifies the type of locus described by the given entry:
   <ul>
    <li><em>complex locus constituent</em>&nbsp;- transcriptional unit that is part of a named complex locus</li>
    <li><em>endogenous retrovirus</em>&nbsp;- integrated retroviral elements that are transmitted through the germline (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000100">SO:0000100</a>)</li>
    <li><em>fragile site</em>&nbsp;- a heritable locus on a chromosome that is prone to DNA breakage</li>
    <li><em>gene with protein product</em>&nbsp;- protein-coding genes (the protein may be predicted and of unknown function) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001217">SO:0001217</a>)</li>
    <li><em>immunoglobulin gene</em>&nbsp;- gene segments that undergo somatic recombination to form heavy or light chain immunoglobulin genes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000460">SO:0000460</a>)</li>
    <li><em>immunoglobulin pseudogene</em>&nbsp;- immunoglobulin gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><em>phenotype only</em>&nbsp;- mapped phenotypes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001500">SO:0001500</a>)</li>
    <li><em>pseudogene</em>&nbsp;- genomic DNA sequences that are similar to protein-coding genes but do not encode a functional protein (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000336">SO:0000336</a>)</li>
    <li><em>readthrough</em>&nbsp;- a naturally occurring transcript containing coding sequence from two or more genes that can also be transcribed individually</li>
    <li><em>region</em>&nbsp;- extents of genomic sequence that contain one or more genes, also applied to non-gene areas that do not fall into other types</li>
    <li><em>RNA, cluster</em>&nbsp;- region containing a cluster of small non-coding RNA genes</li>
    <li><em>RNA, long non-coding</em>&nbsp;- non-protein coding genes that encode long non-coding RNAs (lncRNAs); these are at least 200 nt and are represented by a processed trancript and/or at least 3 ESTs</li>
    <li><em>RNA, micro</em>&nbsp;- non-protein coding genes that encode microRNAs (miRNAs) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001265">SO:0001265</a>)</li>
    <li><em>RNA, ribosomal</em>&nbsp;- non-protein coding genes that encode ribosomal RNAs (rRNAs) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001637">SO:0001637</a>)</li>
    <li><em>RNA, small nuclear</em>&nbsp;- non-protein coding genes that encode small nuclear RNAs (snRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001268">SO:0001268</a>)</li>
    <li><em>RNA, small nucleolar</em>&nbsp;- non-protein coding genes that encode small nucleolar RNAs (snoRNAs) containing C/D or H/ACA box domains (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001267">SO:0001267</a>)</li>
    <li><em>RNA, small cytoplasmic</em>&nbsp;- non-protein coding genes that encode small cytoplasmic RNAs (scRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001266">SO:0001266</a>)</li>
    <li><em>RNA, transfer</em>&nbsp;- non-protein coding genes that encode transfer RNAs (tRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001272">SO:0001272</a>)</li>
    <li><em>RNA, small misc</em>&nbsp;- non-protein coding genes that encode miscellaneous types of small ncRNAs</li>
    <li><em>T cell receptor gene</em>&nbsp;- gene segments that undergo somatic recombination to form either alpha, beta, gamma or delta chain T cell receptor genes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000460">SO:0000460</a>)</li>
    <li><em>T cell receptor pseudogene</em>&nbsp;- T cell receptor gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><em>transposable element</em>&nbsp;- a segment of repetitive DNA that can move, or retrotranspose, to new sites within the genome (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0000101">SO:0000101</a>)</li>
    <li><em>unknown</em>&nbsp;- entries where the locus type is currently unknown</li>
    <li><em>virus integration site</em>&nbsp;- target sequence for the integration of viral DNA into the genome</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="FILTER-hgnc_gene__chromosome_1010">
  <dl>
   <dt><a name="FILTER-hgnc_gene__chromosome_1010"></a>Chromosome</dt>
   <dd>The chromosome where the gene can be found.</dd>
  </dl>
 </div>
 </dd>
 <dt>Bulk upload filter</dt>
 <dd>
 <div id="FILTER-upload_list">
  <dl>
   <dt><a name="FILTER-upload_list"></a>Filter by ID, accession or symbol</dt>
   <dd>This field allows the user to provide multiple query values to bulk search BioMart. The list of values must all be of the type selected using the drop down box. Values can be typed/pasted into the text area or uploaded within a file by clicking on the "upload file" link. The types accepted in this filter are as follows:
   <ul>
    <li><em>HGNC ID(s)</em> - A unique ID provided by the HGNC for each gene with an approved symbol. IDs are of the format HGNC:n, where n is a unique number.</li>
    <li><em>Approved symbols</em> - The official gene symbol that has been approved by the HGNC.</li>
    <li><em>Alias gene symbols</em> - Other symbols used to refer to the gene.</li>
    <li><em>Previous HGNC symbols</em> - Symbols previously approved by the HGNC for the gene.</li>
    <li><em>CCDS accessions</em> - The Consensus CDS (CCDS) accession.</li>
    <li><em>INSDC (ENA/GenBank/DDBJ) accessions</em> - INSDC nucleotide sequence accession numbers.</li>
    <li><em>Ensembl gene ID(s)</em> - The ID for an Ensembl gene entry.</li>
    <li><em>Mouse genome informatics (MGI) ID(s)</em> - Mouse Genome Informatics ID for a mouse homolog of human genes.</li>
    <li><em>NCBI Gene ID(s)</em> - IDs that are associated with a gene with NCBI gene.</li>
    <li><em>OMIM ID(s)</em> - Identifier from the Online Mendelian Inheritance in Man (OMIM).</li>
    <li><em>Orphanet ID(s)</em> - The Orphanet ID identifies a gene within orphanet and the rare diseases that are associated to the gene.</li>
    <li><em>Pseudogene.org ID(s)</em> - An ID for a pseudogene entry/sequence within the Pseudogene.org database.</li>
    <li><em>RefSeq accessions</em> - The Reference Sequence (RefSeq) identifier.</li>
    <li><em>Rat Genome Database (RGD) ID(s)</em> - Rat Genome Database ID for a rat homolog of human genes.</li>
    <li><em>UniProt accessions</em> - The UniProt identifier for a protein product of a gene.</li>
    <li><em>Vega gene ID(s)</em> - The Vega gene ID.</li>
   </ul>
   </dd>
  </dl>
 </div>
 </dd>
</dl>
<h4>Family filters</h4>
<dl>
 <dt>HGNC data filter</dt>
 <dd>
 <div id="FILTER-family__name_103">
  <dl>
   <dt><a name="FILTER-family__name_103"></a>Family name</dt>
   <dd>The name given/chosen by the HGNC for the family/group.</dd>
  </dl>
 </div>
 <div id="FILTER-family__alias__alias_101">
  <dl>
   <dt><a name="FILTER-family__alias__alias_101"></a>Family alias</dt>
   <dd>Alternative names that are also used to describe the gene family/group.</dd>
  </dl>
 </div>
 <div id="FILTER-family__root_symbol_103">
  <dl>
   <dt><a name="FILTER-family__root_symbol_103"></a>Root gene symbol</dt>
   <dd>The root/stem symbol that is common to most of the genes belonging to the gene family/group.</dd>
  </dl>
 </div>
 </dd>
 <dt>Bulk upload filter</dt>
 <dd>
 <div id="FILTER-upload_ids">
  <dl>
   <dt><a name="FILTER-upload_ids"></a>Filter by IDs or symbols</dt>
   <dd>This field allows the user to provide multiple family/group IDs, HGNC (gene) IDs and approved gene symbols to BioMart to search. The list of values must all be of the type selected using the drop down box.&nbsp;&nbsp;Values can be typed/pasted into the text area or uploaded within a file by clicking on the "upload file" link.</dd>
  </dl>
 </div>
 </dd>
</dl>
<h3>Attributes</h3>
<p>The Attributes section of the form is where the user selects what they want displayed within their table for download and it is a requirement of BioMart to select at least one attribute. On both the gene and family marts some of the key attributes are selected by default however the user can deselect these defaults. The attribute section is divided up into subsections to group similar attributes fields together. To select or deselect an attribute the user should click on the check box next to the attributes label. Alternatively the user can select or deselect all the attributes within subsection by clicking on the links labelled "select all" and "select none".</p>
<h4>Gene attributes</h4>
<dl>
 <dt>HGNC data</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__hgnc_gene_id_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_gene_id_1010"></a>HGNC ID</dt>
   <dd><span>A unique ID provided by the HGNC for each gene with an approved symbol. IDs are of the format HGNC:n, where n is a unique number.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__status_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__status_1010"></a>Status</dt>
   <dd>Indicates whether the gene is classified as:
   <ul>
    <li><em>Approved</em>&nbsp;- these genes have HGNC-approved gene symbols</li>
    <li><em>Entry withdrawn</em>&nbsp;- these previously approved genes are no longer thought to exist</li>
    <li><em>Symbol withdrawn</em>&nbsp;- a previously approved record that has since been merged into a another record</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__approved_symbol_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__approved_symbol_1010"></a>Approved symbol</dt>
   <dd>The official gene symbol that has been approved by the HGNC and is publicly available. Symbols are approved based on specific <a href="/about/guidelines">HGNC nomenclature guidelines</a>.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__approved_name_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__approved_name_1010"></a>Approved name</dt>
   <dd><span>The official gene name that has been approved by the HGNC and is publicly available. Names are approved based on specific&nbsp;</span><a href="/about/guidelines">HGNC nomenclature guidelines</a><span>.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__hgnc_alias_name__alias_name_107">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_alias_name__alias_name_107"></a>Alias symbol</dt>
   <dd><span>Other symbols used to refer to the gene.</span></dd>
  </dl>
 </div>
 <div>
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_alias_name__alias_name_107"></a>Alias name</dt>
   <dd><span>Other names used to refer to the gene.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__hgnc_previous_symbol__previous_symbol_1012">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_previous_symbol__previous_symbol_1012"></a>Previous symbol</dt>
   <dd><span>Symbols previously approved by the HGNC for the gene.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__hgnc_previous_name__previous_name_1011">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_previous_name__previous_name_1011"></a>Previous name</dt>
   <dd><span>Gene names previously approved by the HGNC for the gene.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__chromosome_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__chromosome_1010"></a>Chromosome</dt>
   <dd>The chromosome where the gene can be found.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__chromosome_location_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__chromosome_location_1010"></a>Chromosome location</dt>
   <dd><span>Indicates the location of the gene or region on the chromosome</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__locus_group_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__locus_group_1010"></a>Locus group</dt>
   <dd>Groups&nbsp;<a href="/help/symbol-report#locus_type">locus types</a>&nbsp;together into related sets. Below is a list of groups and the locus types within the group:
   <ul>
    <li><em>protein-coding gene</em>&nbsp;- contains the "gene with protein product" locus type</li>
    <li><em>non-coding RNA</em>&nbsp;- contains the following locus types:
    <ul>
     <li>RNA, cluster</li>
     <li>RNA, long non-coding</li>
     <li>RNA, micro</li>
     <li>RNA, ribosomal</li>
     <li>RNA, small cytoplasmic</li>
     <li>RNA, small misc</li>
     <li>RNA, small nuclear</li>
     <li>RNA, small nucleolar</li>
     <li>RNA, transfer</li>
    </ul>
    </li>
    <li><em>pseudogene</em>&nbsp;- contains the following types:
    <ul>
     <li>immunoglobulin pseudogene</li>
     <li>pseudogene</li>
     <li>T cell receptor pseudogene</li>
    </ul>
    </li>
    <li><em>phenotype</em>&nbsp;- contains the "phenotype only" locus type</li>
    <li><em>other</em>&nbsp;- contains the following types:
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
    <li><em>withdrawn</em>&nbsp;- contains the "withdrawn" locus type only</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__locus_type_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__locus_type_1010"></a>Locus type</dt>
   <dd>Specifies the type of locus described by the given entry:
   <ul>
    <li><em>complex locus constituent</em>&nbsp;- transcriptional unit that is part of a named complex locus</li>
    <li><em>endogenous retrovirus</em>&nbsp;- integrated retroviral elements that are transmitted through the germline (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000100">SO:0000100</a>)</li>
    <li><em>fragile site</em>&nbsp;- a heritable locus on a chromosome that is prone to DNA breakage</li>
    <li><em>gene with protein product</em>&nbsp;- protein-coding genes (the protein may be predicted and of unknown function) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001217">SO:0001217</a>)</li>
    <li><em>immunoglobulin gene</em>&nbsp;- gene segments that undergo somatic recombination to form heavy or light chain immunoglobulin genes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000460">SO:0000460</a>)</li>
    <li><em>immunoglobulin pseudogene</em>&nbsp;- immunoglobulin gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><em>phenotype only</em>&nbsp;- mapped phenotypes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001500">SO:0001500</a>)</li>
    <li><em>pseudogene</em>&nbsp;- genomic DNA sequences that are similar to protein-coding genes but do not encode a functional protein (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000336">SO:0000336</a>)</li>
    <li><em>readthrough</em>&nbsp;- a naturally occurring transcript containing coding sequence from two or more genes that can also be transcribed individually</li>
    <li><em>region</em>&nbsp;- extents of genomic sequence that contain one or more genes, also applied to non-gene areas that do not fall into other types</li>
    <li><em>RNA, cluster</em>&nbsp;- region containing a cluster of small non-coding RNA genes</li>
    <li><em>RNA, long non-coding</em>&nbsp;- non-protein coding genes that encode long non-coding RNAs (lncRNAs); these are at least 200 nt and are represented by a processed trancript and/or at least 3 ESTs</li>
    <li><em>RNA, micro</em>&nbsp;- non-protein coding genes that encode microRNAs (miRNAs) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001265">SO:0001265</a>)</li>
    <li><em>RNA, ribosomal</em>&nbsp;- non-protein coding genes that encode ribosomal RNAs (rRNAs) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001637">SO:0001637</a>)</li>
    <li><em>RNA, small nuclear</em>&nbsp;- non-protein coding genes that encode small nuclear RNAs (snRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001268">SO:0001268</a>)</li>
    <li><em>RNA, small nucleolar</em>&nbsp;- non-protein coding genes that encode small nucleolar RNAs (snoRNAs) containing C/D or H/ACA box domains (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001267">SO:0001267</a>)</li>
    <li><em>RNA, small cytoplasmic</em>&nbsp;- non-protein coding genes that encode small cytoplasmic RNAs (scRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001266">SO:0001266</a>)</li>
    <li><em>RNA, transfer</em>&nbsp;- non-protein coding genes that encode transfer RNAs (tRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001272">SO:0001272</a>)</li>
    <li><em>RNA, small misc</em>&nbsp;- non-protein coding genes that encode miscellaneous types of small ncRNAs</li>
    <li><em>T cell receptor gene</em>&nbsp;- gene segments that undergo somatic recombination to form either alpha, beta, gamma or delta chain T cell receptor genes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000460">SO:0000460</a>)</li>
    <li><em>T cell receptor pseudogene</em>&nbsp;- T cell receptor gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><em>transposable element</em>&nbsp;- a segment of repetitive DNA that can move, or retrotranspose, to new sites within the genome (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0000101">SO:0000101</a>)</li>
    <li><em>unknown</em>&nbsp;- entries where the locus type is currently unknown</li>
    <li><em>virus integration site</em>&nbsp;- target sequence for the integration of viral DNA into the genome</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__hgnc_family__hgnc_family_id_109">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_family__hgnc_family_id_109"></a>HGNC family ID</dt>
   <dd><span>Each gene family/group has a unique numerical ID that forms the last part of the gene family/group page URL to aid linking and downloading.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__hgnc_family__hgnc_family_name_109">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hgnc_family__hgnc_family_name_109"></a>HGNC family/group name</dt>
   <dd>The name given/chosen by the HGNC for the family/group.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__date_approved_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__date_approved_1010"></a>Date approved</dt>
   <dd><span>Date the gene symbol and name were approved by the HGNC.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__date_modified_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__date_modified_1010"></a>Date modified</dt>
   <dd><span>If applicable, the date the entry was modified by the HGNC.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__date_symbol_changed_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__date_symbol_changed_1010"></a>Date symbol changed</dt>
   <dd><span>If applicable, the date the approved gene symbol was last changed by the HGNC.<br>
   </span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__date_name_changed_1010">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__date_name_changed_1010"></a>Date name changed</dt>
   <dd><span>If applicable, the date the approved gene name was last changed by the HGNC.</span></dd>
  </dl>
 </div>
 </dd>
 <dt>Model organism databases</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__mgd__mgi_id_1024">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__mgd__mgi_id_1024"></a>Mouse genome informatics (MGI) ID</dt>
   <dd><a href="http://www.informatics.jax.org/">Mouse Genome Informatics</a>&nbsp;ID for the mouse homologs of the human gene.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__rgd__rgd_id_1032">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__rgd__rgd_id_1032"></a>Rat genome database (RGD) ID</dt>
   <dd><span></span><a href="http://rgd.mcw.edu/">Rat Genome Database</a>&nbsp;ID for the rat homologs of the human gene.</dd>
  </dl>
 </div>
 </dd>
 <dt>Gene resources</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__ensembl_gene__ensembl_gene_id_104">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__ensembl_gene__ensembl_gene_id_104"></a>Ensembl gene ID</dt>
   <dd>The Ensembl gene ID associated with the HGNC gene symbol.&nbsp;<span>The Ensembl project produces genome databases for vertebrates and other eukaryotic species.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__ncbi_gene__gene_id_1026">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__ncbi_gene__gene_id_1026"></a>NCBI gene ID</dt>
   <dd>The NCBI gene ID associated with the HGNC gene symbol.&nbsp;<a href="https://www.ncbi.nlm.nih.gov/sites/entrez?db=gene">NCBI gene</a><span>&nbsp;at the NCBI provide curated sequence and descriptive information about genetic loci including official nomenclature, synonyms, sequence accessions, phenotypes, EC numbers, MIM numbers, UniGene clusters, homology, map locations, and related web sites.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__ucsc__ucsc_gene_id_1035">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__ucsc__ucsc_gene_id_1035"></a>UCSC gene ID</dt>
   <dd>The UCSC gene ID associated with the HGNC gene symbol. The ID is used within the UCSC genome browser to identify an annotated human gene record within the <a href="https://genome.ucsc.edu/">UCSC genome browser</a>.&nbsp;</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__vega_gene__vega_gene_id_1037">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__vega_gene__vega_gene_id_1037"></a>Vega gene ID</dt>
   <dd><span>The Vega gene ID associated with the HGNC gene symbol.&nbsp;</span>The&nbsp;<a href="http://vega.sanger.ac.uk/index.html">VEGA</a>&nbsp;database is a&nbsp;<span>repository for high-quality gene models produced by the manual annotation of vertebrate genomes.</span></dd>
  </dl>
 </div>
 </dd>
 <dt>Nucleotide resources</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__ccds__ccds_accession_101">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__ccds__ccds_accession_101"></a>CCDS accession</dt>
   <dd><span>The&nbsp;</span><a href="https://www.ncbi.nlm.nih.gov/CCDS/CcdsBrowse.cgi">Consensus CDS (CCDS) project</a><span>&nbsp;is a collaborative effort to identify a core set of human and mouse protein coding regions that are consistently annotated and of high quality. The long term goal is to support convergence towards a standard set of gene annotations.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__ena__ena_accession_103">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__ena__ena_accession_103"></a>INSDC (ENA/GenBank/DDBJ) accession</dt>
   <dd><span>INSDC nucleotide sequence accession numbers selected by the HGNC for a gene.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__refseq__refseq_accession_1031">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__refseq__refseq_accession_1031"></a>RefSeq accession</dt>
   <dd>The Reference Sequence (<a href="https://www.ncbi.nlm.nih.gov/refseq/">RefSeq</a>) identifier displayed within the HGNC gene symbol report. RefSeq aims to provide a comprehensive, integrated, non-redundant set of sequences, including genomic DNA, transcript (RNA), and protein products. RefSeq identifiers are designed to provide a stable reference for gene identification and characterization, mutation analysis, expression studies, polymorphism discovery, and comparative analyses.</dd>
  </dl>
 </div>
 </dd>
 <dt>Protein resources</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__uniprot__uniprot_accession_1036">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__uniprot__uniprot_accession_1036"></a>UniProt accession</dt>
   <dd><span>The <a href="http://www.uniprot.org/">UniProt</a>&nbsp;identifier for a protein product of the gene</span><span>. The UniProt Protein Knowledgebase is described as a curated protein sequence database that provides a high level of annotation, a minimal level of redundancy and high level of integration with other databases.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__enzyme__enzyme_id_105">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__enzyme__enzyme_id_105"></a>Enzyme (EC) ID</dt>
   <dd><span>Enzyme entries have&nbsp;</span><a href="http://www.chem.qmul.ac.uk/iubmb/enzyme/">Enzyme Commission (EC)</a><span>&nbsp;numbers associated with them that indicate the hierarchical functional classes to which they belong.</span></dd>
  </dl>
 </div>
 </dd>
 <dt>Clinical resources</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__cosmic__cosmic_symbol_102">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__cosmic__cosmic_symbol_102"></a>Cosmic symbol</dt>
   <dd>The gene symbol displayed within the Catalogue Of Somatic Mutations In Cancer (<a href="http://cancer.sanger.ac.uk/cosmic">Cosmic</a>). Most of the gene symbols will be the same as HGNC approved gene symbol but for some genes in Cosmic this may not be the case.&nbsp;</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__omim__omim_id_1027">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__omim__omim_id_1027"></a>OMIM ID</dt>
   <dd><span>Identifier provided by&nbsp;</span><a href="http://www.omim.org/">Online Mendelian Inheritance in Man (OMIM)</a><span>. This database is described as a catalog of human genes and genetic disorders containing textual information and links to additional related resources.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__orphanet__orphanet_id_1028">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__orphanet__orphanet_id_1028"></a>Orphanet ID</dt>
   <dd><span>Orphanet is the reference portal for information on rare diseases and orphan drugs, for all audiences. Orphanet’s aim is to help improve the diagnosis, care and treatment of patients with rare diseases. The Orphanet ID identifies a gene within orphanet and the rare diseases that are associated to the gene.</span>&nbsp;</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__lrg__lrg_id_1020">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__lrg__lrg_id_1020"></a>Locus reference genomic (LRG) ID</dt>
   <dd>LRG sequences provide a stable genomic DNA framework for reporting mutations with a permanent ID and a core content that never changes.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__lsdb__lsdb_name_1021">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__lsdb__lsdb_name_1021"></a>Locus specific database (LSDB) name</dt>
   <dd><span>This contains LSDB database names pertinent to the gene.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__lsdb__lsdb_url_1021">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__lsdb__lsdb_url_1021"></a>Locus specific database (LSDB) URL</dt>
   <dd>This contains LSDB database URL pertinent to the gene.</dd>
  </dl>
 </div>
 </dd>
 <dt>References</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__pubmed__pubmed_id_1030">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__pubmed__pubmed_id_1030"></a>PubMed ID</dt>
   <dd><span>Identifier that links to published articles relevant to the gene in the NCBI's&nbsp;</span><a href="https://www.ncbi.nlm.nih.gov/pubmed">PubMed database</a><span>.</span></dd>
  </dl>
 </div>
 </dd>
 <dt>Other external resources</dt>
 <dd>
 <div id="ATTRIB-hgnc_gene__hcdm__cd_name_106">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__hcdm__cd_name_106"></a>HCDM CD name</dt>
   <dd>The CD name for a cellular differentiation molecule&nbsp;found within the <a href="http://www.hcdm.org/">HCDM</a> database.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__homeodb__homeodb_id_1013">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__homeodb__homeodb_id_1013"></a>HomeoDB ID</dt>
   <dd>ID for a homeobox gene within the Homeobox database (<a href="http://homeodb.zoo.ox.ac.uk/">HomeoDB2</a>).</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__horde__horde_symbol_1014">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__horde__horde_symbol_1014"></a>HORDE symbol</dt>
   <dd>The ID for an olfactory receptor gene entry within the&nbsp;<span>Human Olfactory Receptor Data Exploratorium (<a href="http://genome.weizmann.ac.il/horde/pages/about_us">HORDE</a>) database.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__imgt_gene__imgt_gene_symbol_1015">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__imgt_gene__imgt_gene_symbol_1015"></a>IMGT gene symbol</dt>
   <dd>The IMGT/GENE-DB gene symbol for immunoglobulin and T-cell receptor genes associated to the HGNC gene. The gene symbols are either the same as, or equivalent to, HGNC approved gene symbols. Equivalent IMGT symbols include the character "/" which is not present in HGNC approved symbols. The presence of an IMGT gene symbol indicates that the gene can be found within the&nbsp;IMGT/GENE-DB.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__intermediate_filament_db__if_hgnc_id_1016">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__intermediate_filament_db__if_hgnc_id_1016"></a>Intermediate filament database HGNC ID</dt>
   <dd>The HGNC ID stored within the&nbsp;<a href="http://www.interfil.org/index.php">Human Intermediate Filament Database</a>&nbsp;for an intermediate filament gene.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__iuphar__iuphar_id_1017">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__iuphar__iuphar_id_1017"></a>IUPHAR/BPS guide to pharmacology ID</dt>
   <dd><a href="http://www.guidetopharmacology.org/">IUPHAR/BPS Guide to PHARMACOLOGY</a> is an&nbsp;<span>expert-driven guide to pharmacological targets and the substances that act on them. The ID is their object ID that is used as an identifier for a gene record within their database.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__mamit_trnadb__mamit_id_1022">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__mamit_trnadb__mamit_id_1022"></a>mamit-tRNADB ID</dt>
   <dd><a href="http://mamit-trna.u-strasbg.fr/">Mamit-tRNAdb</a> is a compilation of mammalian mitochondrial tRNA genes. The ID refers to a tRNA gene within the mamit-tRNAdb database.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__merops__merops_id_1023">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__merops__merops_id_1023"></a>Merops ID</dt>
   <dd><span>The&nbsp;</span><a href="https://www.ebi.ac.uk/merops/"><em>MEROPS</em></a><span>&nbsp;database is an information resource for peptidases (also termed proteases, proteinases and proteolytic enzymes) and the proteins that inhibit them.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__mirbase__mirbase_accession_1025">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__mirbase__mirbase_accession_1025"></a>mirBase accession</dt>
   <dd>An accession number for a microRNA sequence within the <a href="http://microrna.sanger.ac.uk/">miRBase</a>&nbsp;database for the HGNC gene.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__pseudogene_org__pseudogene_org_id_1029">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__pseudogene_org__pseudogene_org_id_1029"></a>Pseudogene.org ID</dt>
   <dd>An ID for a pseudogene entry/sequence within the&nbsp;<a href="http://www.pseudogene.org/">Pseudogene.org</a>&nbsp;database for the HGNC gene.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__slc_bioparadigms__slc_bioparadigms_symbol_1033">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__slc_bioparadigms__slc_bioparadigms_symbol_1033"></a>SLC bioparadigms symbol</dt>
   <dd>The gene symbol for a solute carrier gene as found in the <a href="http://www.bioparadigms.org/slc/intro.htm">Bioparadigms SLC tables</a> database.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__snornabase__snoid_1034">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__snornabase__snoid_1034"></a>snoRNABase (snoid) ID</dt>
   <dd><a href="https://www-snorna.biotoul.fr/">snoRNABase</a> is a comprehensive database of human H/ACA and C/D box snoRNAs. The ID itself refers to a snoRNA page within the database resource.</dd>
  </dl>
 </div>
 <div id="ATTRIB-hgnc_gene__lncrnadb__lncrnadb_symbol_1019">
  <dl>
   <dt><a name="ATTRIB-hgnc_gene__lncrnadb__lncrnadb_symbol_1019"></a>LncRNADB symbol</dt>
   <dd><a href="http://lncrnadb.com/">lncRNAdb</a>&nbsp;is a&nbsp;<span>database providing comprehensive annotations of eukaryotic long non-coding RNAs (lncRNAs).&nbsp;Most of the gene symbols will be the same as HGNC approved gene symbols however for some genes this may not be the case.</span></dd>
  </dl>
 </div>
 </dd>
</dl>
<h4>Family/group attributes</h4>
<dl>
 <dt>HGNC family/group attributes</dt>
 <dd>
 <div id="ATTRIB-family__family_id_103">
  <dl>
   <dt><a name="ATTRIB-family__family_id_103"></a>Family ID</dt>
   <dd><span>Each gene family/group has a unique numerical ID that forms the last part of the gene family/group page URL to aid linking and downloading.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-family__name_103">
  <dl>
   <dt><a name="ATTRIB-family__name_103"></a>Family name</dt>
   <dd>The name given/chosen by the HGNC for the family/group.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__alias__alias_101">
  <dl>
   <dt><a name="ATTRIB-family__alias__alias_101"></a>Family alias</dt>
   <dd><span>Other commonly-used gene family/group names and abbreviations.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-family__root_symbol_103">
  <dl>
   <dt><a name="ATTRIB-family__root_symbol_103"></a>Root gene symbol</dt>
   <dd>The root/stem symbol that is common to most of the genes belonging to the gene family/group.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__description_103">
  <dl>
   <dt><a name="ATTRIB-family__description_103"></a>Description</dt>
   <dd>A brief description about the gene family/group in question.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__description_source_103">
  <dl>
   <dt><a name="ATTRIB-family__description_source_103"></a>Description source</dt>
   <dd>The source of the text for the description. Sources are usually from wikipedia, UniProt or our own HGNC description. Other sources may be used.&nbsp;</dd>
  </dl>
 </div>
 </dd>
 <dt>External family/group resources</dt>
 <dd>
 <div id="ATTRIB-family__external_resource__name_102">
  <dl>
   <dt><a name="ATTRIB-family__external_resource__name_102"></a>Resource name</dt>
   <dd>Gene family/group specific database resource name.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__external_resource__description_102">
  <dl>
   <dt><a name="ATTRIB-family__external_resource__description_102"></a>Resource description</dt>
   <dd>Gene family/group specific database resource description.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__external_resource__url_102">
  <dl>
   <dt><a name="ATTRIB-family__external_resource__url_102"></a>Resource URL</dt>
   <dd>Gene family/group specific database resource URL.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__pubmed__pubmed_id_106">
  <dl>
   <dt><a name="ATTRIB-family__pubmed__pubmed_id_106"></a>PubMed ID</dt>
   <dd><span>PubMed ID for a reference pertinent to the gene family/group. We do</span><span>&nbsp;not aim to list all possible published papers on the family/group but we provide PubMed IDs to papers that first described the gene family/group in question or papers that are particularly relevant to the nomenclature of the genes.</span></dd>
  </dl>
 </div>
 </dd>
 <dt>HGNC Gene attributes</dt>
 <dd>
 <div id="ATTRIB-family__gene__hgnc_gene_id_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__hgnc_gene_id_104"></a>HGNC ID (gene)</dt>
   <dd><span>A unique ID provided by the HGNC for each gene with an approved symbol. IDs are of the format HGNC:n, where n is a unique number.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__symbol_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__symbol_104"></a>Approved symbol</dt>
   <dd><span>The official gene symbol that has been approved by the HGNC and is publicly available. Symbols are approved based on specific&nbsp;</span><a href="/about/guidelines">HGNC nomenclature guidelines</a><span>. In the HTML results page this ID links to the HGNC Symbol Report for that gene.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__name_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__name_104"></a>Approved name</dt>
   <dd><span>The official gene name that has been approved by the HGNC and is publicly available. Names are approved based on specific&nbsp;</span><a href="/about/guidelines">HGNC nomenclature guidelines</a><span>.</span></dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__status_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__status_104"></a>Status</dt>
   <dd>Indicates whether the gene is classified as:
   <ul>
    <li><em>Approved</em>&nbsp;- these genes have HGNC-approved gene symbols</li>
    <li><em>Entry withdrawn</em>&nbsp;- these previously approved genes are no longer thought to exist</li>
    <li><em>Symbol withdrawn</em>&nbsp;- a previously approved record that has since been merged into a another record</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__locus_group_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__locus_group_104"></a>Locus group</dt>
   <dd>Groups&nbsp;<a href="/help/symbol-report#locus_type">locus types</a>&nbsp;together into related sets. Below is a list of groups and the locus types within the group:
   <ul>
    <li><em>protein-coding gene</em>&nbsp;- contains the "gene with protein product" locus type</li>
    <li><em>non-coding RNA</em>&nbsp;- contains the following locus types:
    <ul>
     <li>RNA, cluster</li>
     <li>RNA, long non-coding</li>
     <li>RNA, micro</li>
     <li>RNA, ribosomal</li>
     <li>RNA, small cytoplasmic</li>
     <li>RNA, small misc</li>
     <li>RNA, small nuclear</li>
     <li>RNA, small nucleolar</li>
     <li>RNA, transfer</li>
    </ul>
    </li>
    <li><em>pseudogene</em>&nbsp;- contains the following types:
    <ul>
     <li>immunoglobulin pseudogene</li>
     <li>pseudogene</li>
     <li>T cell receptor pseudogene</li>
    </ul>
    </li>
    <li><em>phenotype</em>&nbsp;- contains the "phenotype only" locus type</li>
    <li><em>other</em>&nbsp;- contains the following types:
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
    <li><em>withdrawn</em>&nbsp;- contains the "withdrawn" locus type only</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__locus_type_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__locus_type_104"></a>Locus type</dt>
   <dd>Specifies the type of locus described by the given entry:
   <ul>
    <li><em>complex locus constituent</em>&nbsp;- transcriptional unit that is part of a named complex locus</li>
    <li><em>endogenous retrovirus</em>&nbsp;- integrated retroviral elements that are transmitted through the germline (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000100">SO:0000100</a>)</li>
    <li><em>fragile site</em>&nbsp;- a heritable locus on a chromosome that is prone to DNA breakage</li>
    <li><em>gene with protein product</em>&nbsp;- protein-coding genes (the protein may be predicted and of unknown function) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001217">SO:0001217</a>)</li>
    <li><em>immunoglobulin gene</em>&nbsp;- gene segments that undergo somatic recombination to form heavy or light chain immunoglobulin genes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000460">SO:0000460</a>)</li>
    <li><em>immunoglobulin pseudogene</em>&nbsp;- immunoglobulin gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><em>phenotype only</em>&nbsp;- mapped phenotypes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001500">SO:0001500</a>)</li>
    <li><em>pseudogene</em>&nbsp;- genomic DNA sequences that are similar to protein-coding genes but do not encode a functional protein (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000336">SO:0000336</a>)</li>
    <li><em>readthrough</em>&nbsp;- a naturally occurring transcript containing coding sequence from two or more genes that can also be transcribed individually</li>
    <li><em>region</em>&nbsp;- extents of genomic sequence that contain one or more genes, also applied to non-gene areas that do not fall into other types</li>
    <li><em>RNA, cluster</em>&nbsp;- region containing a cluster of small non-coding RNA genes</li>
    <li><em>RNA, long non-coding</em>&nbsp;- non-protein coding genes that encode long non-coding RNAs (lncRNAs); these are at least 200 nt and are represented by a processed trancript and/or at least 3 ESTs</li>
    <li><em>RNA, micro</em>&nbsp;- non-protein coding genes that encode microRNAs (miRNAs) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001265">SO:0001265</a>)</li>
    <li><em>RNA, ribosomal</em>&nbsp;- non-protein coding genes that encode ribosomal RNAs (rRNAs) (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0001637">SO:0001637</a>)</li>
    <li><em>RNA, small nuclear</em>&nbsp;- non-protein coding genes that encode small nuclear RNAs (snRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001268">SO:0001268</a>)</li>
    <li><em>RNA, small nucleolar</em>&nbsp;- non-protein coding genes that encode small nucleolar RNAs (snoRNAs) containing C/D or H/ACA box domains (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001267">SO:0001267</a>)</li>
    <li><em>RNA, small cytoplasmic</em>&nbsp;- non-protein coding genes that encode small cytoplasmic RNAs (scRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001266">SO:0001266</a>)</li>
    <li><em>RNA, transfer</em>&nbsp;- non-protein coding genes that encode transfer RNAs (tRNAs) (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0001272">SO:0001272</a>)</li>
    <li><em>RNA, small misc</em>&nbsp;- non-protein coding genes that encode miscellaneous types of small ncRNAs</li>
    <li><em>T cell receptor gene</em>&nbsp;- gene segments that undergo somatic recombination to form either alpha, beta, gamma or delta chain T cell receptor genes (<a href="http://www.sequenceontology.org/miso/current_cvs/term/SO:0000460">SO:0000460</a>)</li>
    <li><em>T cell receptor pseudogene</em>&nbsp;- T cell receptor gene segments that are inactivated due to frameshift mutations and/or stop codons in the open reading frame</li>
    <li><em>transposable element</em>&nbsp;- a segment of repetitive DNA that can move, or retrotranspose, to new sites within the genome (<a href="http://www.sequenceontology.org/browser/current_cvs/term/SO:0000101">SO:0000101</a>)</li>
    <li><em>unknown</em>&nbsp;- entries where the locus type is currently unknown</li>
    <li><em>virus integration site</em>&nbsp;- target sequence for the integration of viral DNA into the genome</li>
   </ul>
   </dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__chromosome_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__chromosome_104"></a>Chromosome</dt>
   <dd>The chromosome where the gene can be found.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__date_approved_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__date_approved_104"></a>Date approved</dt>
   <dd>Date the gene symbol and name were approved by the HGNC.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__date_modified_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__date_modified_104"></a>Date modified</dt>
   <dd>If applicable, the date the gene entry was modified by the HGNC.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__date_name_changed_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__date_name_changed_104"></a>Date name changed</dt>
   <dd>If applicable, the date the approved gene name was last changed by the HGNC.</dd>
  </dl>
 </div>
 <div id="ATTRIB-family__gene__date_symbol_changed_104">
  <dl>
   <dt><a name="ATTRIB-family__gene__date_symbol_changed_104"></a>Date symbol changed</dt>
   <dd>If applicable, the date the approved gene symbol was last changed by the HGNC.</dd>
  </dl>
 </div>
 </dd>
 <dt>Other external resources</dt>
 <dd>
 <div>
  <dl>
   <dt><a name=""></a>Ensembl gene ID</dt>
   <dd>The Ensembl gene ID associated with the HGNC gene symbol.&nbsp;The Ensembl project produces genome databases for vertebrates and other eukaryotic species.</dd>
  </dl>
 </div>
 <div>
  <dl>
   <dt><a name=""></a>NCBI gene ID</dt>
   <dd>The NCBI gene ID associated with the HGNC gene symbol.&nbsp;<a href="https://www.ncbi.nlm.nih.gov/sites/entrez?db=gene">NCBI gene</a>&nbsp;at the NCBI provide curated sequence and descriptive information about genetic loci including official nomenclature, synonyms, sequence accessions, phenotypes, EC numbers, MIM numbers, UniGene clusters, homology, map locations, and related web sites.</dd>
  </dl>
 </div>
 <div>
  <dl>
   <dt><a name=""></a>UCSC gene ID</dt>
   <dd>The UCSC gene ID associated with the HGNC gene symbol. The ID is used within the UCSC genome browser to identify an annotated human gene record within the&nbsp;<a href="https://genome.ucsc.edu/">UCSC genome browser</a>.</dd>
  </dl>
 </div>
 <div>
  <dl>
   <dt><a name=""></a>UniProt accession</dt>
   <dd>The&nbsp;<a href="http://www.uniprot.org">UniProt</a>&nbsp;identifier for a protein product of the gene. The UniProt Protein Knowledgebase is described as a curated protein sequence database that provides a high level of annotation, a minimal level of redundancy and high level of integration with other databases.</dd>
  </dl>
 </div>
 <div>
  <dl>
   <dt><a name=""></a>Vega gene ID</dt>
   <dd>The Vega gene ID associated with the HGNC gene symbol.&nbsp;The&nbsp;<a href="http://vega.sanger.ac.uk/index.html">VEGA</a>&nbsp;database is a&nbsp;repository for high-quality gene models produced by the manual annotation of vertebrate genomes.</dd>
  </dl>
 </div>
 </dd>
</dl>
<h2>Example of how to use BioMart</h2>
<div class="youtube-container">
<iframe src="https://www.youtube-nocookie.com/embed/YcLnR9kYqUs?cc_load_policy=1&rel=0&vq=hd1080" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
