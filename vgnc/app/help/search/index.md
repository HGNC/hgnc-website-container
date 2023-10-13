---
layout:     default
title:      Search help
date:       2016-07-20
mod_date:   Wednesday, July 20, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

<p>Our search options allow users to search all of our active gene symbol reports and gene group reports quickly and with ease. The search server utilises Apache Solr which offers a powerful full-text search, hit highlighting and faceted searching. Faceted searching allows you to search for a particular keyword and then filter the results by record/page type, locus group and locus type.</p>

<p>The search form can be found within the masthead of each page. Enter a search term within the search input box and click on the spy glass icon; the default option searches the whole site including gene symbol reports and gene groups. Users can also click on the drop down to the left of the input box and search only specific areas of the site (i.e symbols or gene groups).</p>

<h2>Basic search</h2>
<p>The simplest way to search is to type a query word/ID into the input box within the masthead and click on the spy glass while the dropdown specifies "Search all". The default option is a full-text search over all the indexes and fields. If reports are found containing the keyword/ID they are displayed in order of relevance (for more information see indexed fields for each search type). On the left hand side of the results page the filter options (where available) are shown with the numbers of reports associated with each facet. If the results include gene symbols then clicking on the facet "Gene" will filter the results by this type and will change the faceting to display the locus groups and types that are relevant to the search results; enabling further filtering by locus type. Users can also change the default number of results per page from 10 up to 200.</p>

<p>The results display specific fields from within the search index which differ depending on the document type. The first line of each result contains the <strong>gene symbol</strong> and the <strong>gene name</strong> if the result is a gene symbol report or the <strong>group name</strong> if it's a gene group report. The second row will show the type of the indexed document (i.e gene, or group) and will also contain some of the important fields to help identify the hit. The third row reports the field the keyword/ID matches, so if the keyword matched an approved symbol within a gene symbol report the third row would say "<strong>Matches: Gene symbol etc</strong>" as seen below in figure 1.</p>

<figure>
  <img src="/img/screenshot/search/search-all-vgnc.png" alt="Search everything example" class="img-responsive center-block">
  <figcaption class="text-center">Figure 1: Example of a basic "Search all" search showing the facets, paging and summarised information.</figcaption>
</figure>

<h2>Advanced search</h2>
<p>The search application allows users to make advanced queries using the search box. In this section we describe how to specify the search type, use wildcards, logic operators and specify indexed fields.</p>

<h3>Search types</h3>
<p>Instead of searching everything, users can select to search only for gene symbol reports, or for gene groups only by selecting these options from the dropdown next to the search input box within the masthead.</p>

<h3>Wildcard search</h3>
<p>Sometimes it may be useful to match records based on a query pattern rather than a keyword or ID. Our search allows users to use wildcard operators with an asterisk (<code style="font-weight: bold;">*</code>) to stand in place for one or more characters and a question mark (<code style="font-weight: bold;">?</code>) to stand in place for a single character substitution. Multple wildcards can be used in the same query, for instance searching for <code style="font-weight: bold;">AB?1*</code> will find the symbols <code style="font-weight: bold;">ABI1</code>, <code style="font-weight: bold;">ABL1</code>, <code style="font-weight: bold;">ABT1</code>.</p>

<h3>Logic operators</h3>
<p>By default the search application uses the logical operator <code style="font-weight: bold;">OR</code>, so inputing <code style="font-weight: bold;">BRAF RNA</code> into the search box actually equates to <code style="font-weight: bold;">BRAF OR RNA</code> so some of the results will contain BRAF and some will contain RNA and others may contain both. Sometime however this isn't what a user wants to search. Lets say a user wants to find reports that contain both BRAF and RNA in the same report. Typing in <code style="font-weight: bold;">BRAF RNA</code> will unfortunately return over 1000 hits. By changing the search query to <code style="font-weight: bold;">BRAF AND RNA</code> the results returned are more pertinent and reduces the number of hits returned. Alternatively asking for reports that do not contain a keyword/ID may be preferable therefore users may use <code style="font-weight: bold;">NOT</code> or <code style="font-weight: bold;">-</code> within term such as <code style="font-weight: bold;">BRAF NOT RNA</code> or <code style="font-weight: bold;">BRAF -RNA</code>.</p>

<h3>Phrases</h3>
<p>As discussed above the default operator is <code style="font-weight: bold;">OR</code>, so if a search using the term <code style="font-weight: bold;">protein arginine methyltransferase 1</code> was used the actual search term will be <code style="font-weight: bold;">protein OR arginine OR methyltransferase OR 1</code>. This can be addressed by simply quoting the query so that the search knows to treat the quoted block as one term like <code style="font-weight: bold;">"protein arginine methyltransferase 1"</code>.</p>

<h3>Indexed fields</h3>
<p>Users may search within a specific indexed field by using the information seen in the indexed fields section below using a very basic notation. To specify an index the user need only to type in to the search field the indexed field key followed immediately with a colon (:) and then the query eg <a href="/tools/search/#!/all?query=entrez_id:463781"><code>entrez_id:463781</code></a>. If the query is not an ID or a keyword "<a href="#phrasing">phrases</a>" can be used after the colon eg <a href="/tools/search/#!/all?query=gene_prev_name:%22cysteine rich angiogenic inducer 61%22"><code>gene_prev_name:"cysteine rich angiogenic inducer 61"</code></a>.</p>

<h2>Indexed fields</h2>
<h3>"Search all" fields</h3>
<dl class="group-spaced">
 
 <dt>ensembl_gene_id</dt>
 <dd><a href="https://www.ensembl.org">Ensembl</a> gene ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/all?query=ensembl_gene_id:ENSFCAG00000010251">ENSFCAG00000010251</a></dd>
 
 <dt>group_alias</dt>
 <dd><span>Other names used to refer to this</span> group as seen within the gene group reports under the "<a href="/help/genegroup/#also_known_as" target="_blank">Also known as</a>" field.</dd>
 
 <dt>group_id</dt>
 <dd>The VGNC gene group ID which can be seen in the URL for a gene group page after the word "group" e.g. <a href="/tools/search/#!/all?query=group_id:46">46</a></dd>
 
 <dt>group_name</dt>
 <dd>The <a href="/help/genegroup/#group_name_root" target="_blank">gene group name</a> as set by the VGNC and seen at the top of the gene group reports e.g. <a href="/tools/search/#!/all?query=group_name:%22Cytochrome P450 family 5%22">Cytochrome P450 family 5</a></dd>
 
 <dt>gene_alias_name</dt>
 <dd><span>Other names used to refer to this gene</span>&nbsp;as seen in the "<a href="/help/symbol-report/#alias_names" target="_blank">Alias names</a>" field in the gene symbol report e.g. <a href="/tools/search/#!/all?query=gene_alias_name:%22cytochrome P450, family 5, subfamily A member 1%22">cytochrome P450, family 5, subfamily A member 1</a></dd>
 
 <dt>gene_alias_symbol</dt>
 <dd><span>Other symbols used to refer to this gene</span>&nbsp;as seen in the "<a href="/help/symbol-report/#alias_syms" target="_blank">Alias symbols</a>" field in the gene symbol report e.g. <a href="/tools/search/#!/all?query=gene_alias_symbol:%22CYP5A1%22">CYP5A1</a></dd>
 
 <dt>gene_curator_notes</dt>
 <dd>Contains additional information related to an entry that has been manually added by an HGNC curator</dd>
 
 <dt>gene_name</dt>
 <dd>VGNC approved name for the gene. Equates to the "<a href="/help/symbol-report/#app_name" target="_blank">Approved name</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/all?query=gene_name:%22zinc%20finger%20protein%20536%22">zinc finger protein 536</a></dd>
 
 <dt>gene_prev_name</dt>
 <dd><span>Gene names previously approved by the VGNC for this gene</span>. Equates to the "<a href="/help/symbol-report/#prev_names" target="_blank">Previous names</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/all?query=gene_prev_name:%22hyaluronoglucosaminidase%201%22">hyaluronoglucosaminidase 1</a></dd>
 
 <dt>gene_prev_symbol</dt>
 <dd><span>Gene symbols previously approved by the VGNC for this gene.</span>&nbsp;Equates to the "<a href="/help/symbol-report/#prev_syms" target="_blank">Previous symbols</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/all?query=gene_prev_symbol:SEPT1">SEPT1</a></dd>
 
 <dt>gene_symbol</dt>
 <dd>The VGNC approved gene symbol. Equates to the "<a href="/help/symbol-report/#app_sym" target="_blank">Approved symbol</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/all?query=gene_symbol:KLF4">KLF4</a></dd>
 
 <dt>locus_group</dt>
 <dd>A group name for a set of related locus types as defined by the VGNC e.g. <a href="/tools/search/#!/all?query=locus_group:%22pseudogene%22">pseudogene</a>.</dd>
 
 <dt>locus_type</dt>
 <dd>The <a href="/help/symbol-report/#locus_type" target="_blank">locus type</a> as set by the VGNC e.g.<a href="/tools/search/#!/all?query=locus_type:%22gene%20with%20protein%20product%22">gene with protein product</a></dd>
 
 <dt>ncbi_gene_id</dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/gene">NCBI gene</a> ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/all?query=ncbi_gene_id:101082021">101082021</a></dd>
 
 <dt>root_symbol</dt>
 <dd>The <a href="/help/genegroup/#group_name_root" target="_blank">common root gene symbol</a> associated to a group if a common root symbol exists.</dd>
 
 <dt>symbol_status</dt>
 <dd><span>Status of the symbol report, which can be either "Approved" or "Entry Withdrawn"</span> e.g. <a href="/tools/search/#!/all?query=symbol_status:Approved">Approved</a></dd>
 
 <dt>uniprot_id</dt>
 <dd><a href="http://www.uniprot.org/">UniProt</a> protein accession. Found within the "<a href="/help/symbol-report/#protein" target="_blank">Protein resource</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/all?query=uniprot_id:A5PJU9">A5PJU9</a></dd>


 <dt>vgnc_id</dt>
 <dd><a href="/help/symbol-report/#vgnc_id" target="_blank">VGNC ID</a>.&nbsp;<span>A unique ID created by the VGNC for every approved symbol</span> e.g. <a href="/tools/search/#!/all?query=vgnc_id:%22VGNC:1097%22">VGNC:1097</a></dd>
</dl>

<h3>"Search Genes" fields</h3>
<dl class="group-spaced">
 
 <dt>alias_name</dt>
 <dd><span>Other names used to refer to this gene</span>&nbsp;as seen in the "<a href="/help/symbol-report/#alias_names" target="_blank">Alias names</a>" field in the gene symbol report e.g. <a href="/tools/search/#!/genes?query=alias_name:%22cytochrome%20P450,%20family%205,%20subfamily%20A%20member%201%22">cytochrome P450, family 5, subfamily A member 1</a></dd>
 
 <dt>alias_symbol</dt>
 <dd><span>Other symbols used to refer to this gene</span>as seen in the "<a href="/help/symbol-report/#alias_syms" target="_blank">Alias symbols</a>" field in the gene symbol report e.g. <a href="/tools/search/#!/genes?query=alias_symbol:CYP5A1">CYP5A1</a></dd>

 <dt>ensembl_gene_id</dt>
 <dd><a href="https://www.ensembl.org">Ensembl</a> gene ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/genes?query=ensembl_gene_id:ENSFCAG00000010251">ENSFCAG00000010251</a></dd>
 
 <dt>locus_group</dt>
 <dd><span>A group name for a set of related locus types as defined by the VGNC</span>&nbsp;e.g. <a href="/tools/search/#!/genes?query=locus_group:%22pseudogene%22">pseudogene</a></dd>
 
 <dt>locus_type</dt>
 <dd>The <a href="/help/symbol-report/#locus_type" target="_blank">locus type</a> as set by the VGNC e.g. <a href="/tools/search/#!/genes?query=locus_type:%22gene%20with%20protein%20product%22">gene with protein product</a></dd>
  
 <dt>name</dt>
 <dd>VGNC approved name for the gene. Equates to the "<a href="/help/symbol-report/#app_name" target="_blank">Approved name</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/genes?query=name:%22zinc%20finger%20protein%20536%22">zinc finger protein 536</a></dd>
 
 <dt>ncbi_gene_id</dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/gene">NCBI gene</a> ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/genes?query=ncbi_gene_id:101082021">101082021</a></dd>
 
 <dt>prev_name</dt>
 <dd><span>Gene names previously approved by the VGNC for this gene</span>. Equates to the "<a href="/help/symbol-report/#prev_names" target="_blank">Previous names</a>" field within the gene symbol report. e.g. <a href="/tools/search/#!/genes?query=prev_name:%22hyaluronoglucosaminidase%201%22">hyaluronoglucosaminidase 1</a></dd>
 
 <dt>prev_symbol</dt>
 <dd><span>Symbols previously approved by the VGNC for this gene</span>. Equates to the "<a href="/help/symbol-report/#prev_syms" target="_blank">Previous symbols</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/genes?query=prev_symbol:SEPT1">SEPT1</a></dd>
 
 <dt>status</dt>
 <dd>VGNC status for gene symbol reports the values of which will either be "Approved" or "Entry Withdrawn" e.g. <a href="/tools/search/#!/genes?query=status:Approved">Approved</a></dd>
 
 <dt>symbol</dt>
 <dd>The VGNC approved gene symbol. Equates to the "<a href="/help/symbol-report/#app_sym" target="_blank">Approved symbol</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/genes?query=symbol:KLF4">KLF4</a></dd>
 
 <dt>uniprot_ids</dt>
 <dd><a href="http://www.uniprot.org/">UniProt</a> protein accession. Found within the "<a href="/help/symbol-report/#protein" target="_blank">Protein resource</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/genes?query=uniprot_ids:A5PJU9">A5PJU9</a></dd>
 
 <dt>vgnc_id</dt>
 <dd><a href="/help/symbol-report/#vgnc_id" target="_blank">VGNC ID</a>. A unique ID created by the VGNC for every approved symbol e.g. <a href="/tools/search/#!/genes?query=vgnc_id:%22VGNC:1097%22">VGNC:1097</a></dd>
 
</dl>

<h3>"Search Gene groups" fields</h3>
<dl class="group-spaced">

 <dt>group_alias</dt>
 <dd><span>Other names used to refer to this</span> group as seen within the gene group reports under the "<a href="/help/genegroup/#also_known_as" target="_blank">Also known as</a>" field.</dd>

 <dt>group_id</dt>
 <dd>The VGNC gene group ID which can be seen in the URL for a gene group page after the word "group" e.g. <a href="/tools/search/#!/groups?query=group_id:46">46</a></dd>

 <dt>group_name</dt>
 <dd>The <a href="/help/genegroup/#group_name_root" target="_blank">gene group name</a> as set by the VGNC and seen at the top of the gene group reports e.g. <a href="/tools/search/#!/groups?query=group_name:%22Cytochrome%20P450%20family 5%22">Cytochrome P450 family 5</a></dd>

 <dt>vgnc_id</dt>
 <dd><a href="/help/symbol-report/#vgnc_id" target="_blank">VGNC ID</a>. <span>A unique ID created by the VGNC for every approved symbol</span> e.g. <a href="/tools/search/#!/groups?query=vgnc_id:%22VGNC:42517%22">VGNC:42517</a></dd>

 <dt>root_symbol</dt>
 <dd>The <a href="/help/genegroup/#group_name_root" target="_blank">common root gene symbol</a> associated to a group if a common root symbol exists e.g. <a href="/tools/search/#!/groups?query=root_symbol:CYP">CYP</a></dd>
</dl>
