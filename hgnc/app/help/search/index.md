---
layout: default
title: Search help
date: 2016-07-20
mod_date: Friday, November 13, 2020
author: Kristian Gray
editor: Kristian Gray
published: true
---

<p><strong>Please note:</strong> You no longer have to use the wildcard <code style="font-weight: bold;">*</code> when searching via a symbol. This makes it much easier to search our database of gene symbol reports using a root/prefix of a symbol such as ZNF (for Zinc finger gene) or OR (for Olfactory receptors). Our search will also give suggestions while you type and by clicking on a suggestion will take you straight to the record rather than having to use the search results interface.</p>

<p>Our search allows users to search all of our active gene symbol reports, gene group reports and static web pages quickly and with ease. The search server utilises Apache Solr which offers a powerful full-text search, hit highlighting and faceted searching. Faceted searching allows you to search for a particular keyword and then filter the results by record/page type, locus group and locus type.</p>

<p>The search form can be found within the mast head of each page. Enter a search term within the search input box and click on the spy glass icon. When typing into the inbox field, suggestions may appear. Selecting a suggestion will take you to the record bypassing the search result from for a speedier service. Please remember that this is a suggestion rather than the full result of a search. To retrieve the full result please don't select a suggestion and press either entery or click on the spy glass icon.</p>

<h2>Basic search</h2>
<p>The simplest way to search is to type a query word/ID into the input box within the mast head and click on the spy glass. The default option is a full-text search over all the indexes and fields. If reports are found containing the keyword/ID they are displayed in order of relevance (for more information see indexed fields for each search type). On the left hand side of the results page the filter options (where available) are shown with the numbers of reports associated with each facet. If the results include gene symbols then clicking on the facet "Gene" will filter the results by this type and will change the faceting to display the locus groups and types that are relevant to the search results; enabling further filtering by locus type. Users can also change the default number of results per page from 10 up to 200 and download the results from the search in either TXT (tab separated) or JSON format.</p>

<p>The results display specific fields from within the search index which differ depending on the document type. The first line of each result contains the <strong>gene symbol</strong> and the <strong>gene name</strong> if the result is a gene symbol report, the <strong>group name</strong> if it's a gene group report or the <strong>page title</strong> if it hits any other page within the site. The second row will show the type of the indexed document (i.e gene, group or site) if searching everything, and will also contain some of the important fields to help identify the hit. The third row reports the field the keyword/ID matches, so if the keyword matched an approved symbol within a gene symbol report the third row would say "<strong>Matches: Gene symbol etc</strong>" as seen below in figure 1.</p>

<figure>
  <img src="/img/screenshot/search/search-all-918x682-20210401.png" alt="Search everything example" class="img-responsive center-block">
  <figcaption class="text-center">Figure 1: Example of a basic "Search everything" search showing the facets, paging and summarised information.</figcaption>
</figure>

<h2>Advanced search</h2>
<p>The search application allows users to make advanced queries using the search box. In this section we describe how to specify the search type, use wildcards, logic operators and specify indexed fields.</p>

<h3>Search types</h3>
<p>Instead of searching everything, users can select to search only for gene symbol reports, gene groups or the static content of the site (e.g. help or news pages) by selecting these options from the dropdown next to the search input box within the mast head.</p>

<h3>Wildcard search</h3>
<p>Sometimes it may be useful to match records based on a query pattern rather than a keyword or ID. Our search allows users to use wildcard operators with an asterisk (<code style="font-weight: bold;">*</code>) to stand in place for one or more characters and a question mark (<code style="font-weight: bold;">?</code>) to stand in place for a single character substitution. Multple wildcards can be used in the same query, for instance searching for <code style="font-weight: bold;">TP?T*</code> will find the symbols <code style="font-weight: bold;">TPMT</code>, <code style="font-weight: bold;">TPST1</code>, <code style="font-weight: bold;">TPST2P1</code>.</p>

<h3>Logic operators</h3>
<p>By default the search application uses the logical operator <code style="font-weight: bold;">OR</code>, so inputing <code style="font-weight: bold;">BRAF RNA</code> into the search box actually equates to <code style="font-weight: bold;">BRAF OR RNA</code> so some of the results will contain BRAF and some will contain RNA and others may contain both. Sometime however this isn't what a user wants to search. Lets say a user wants to find reports that contain both BRAF and RNA in the same report. Typing in <code style="font-weight: bold;">BRAF RNA</code> will unfortunately return over 7000 hits. By changing the search query to <code style="font-weight: bold;">BRAF AND RNA</code> the results returned are more pertinent and reduces the number of hits returned. Alternatively asking for reports that do not contain a keyword/ID may be preferable therefore users may use <code style="font-weight: bold;">NOT</code> or <code style="font-weight: bold;">-</code> within term such as <code style="font-weight: bold;">BRAF NOT RNA</code> or <code style="font-weight: bold;">BRAF -RNA</code>.</p>

<h3>Phrases</h3>
<p>As discussed above the default operator is <code style="font-weight: bold;">OR</code>, so if a search using the term <code style="font-weight: bold;">protein arginine methyltransferase 1</code> was used the actual search term will be <code style="font-weight: bold;">protein OR arginine OR methyltransferase OR 1</code>. This can be addressed by simply quoting the query so that the search knows to treat the quoted block as one term like <code style="font-weight: bold;">"protein arginine methyltransferase 1"</code>.</p>

<h3>Indexed fields</h3>
<p>Users may search within a specific indexed field by using the information seen in the indexed fields section below using a very basic notation. To specify an index the user need only to type in to the search field the indexed field key followed immediately with a colon (:) and then the query eg <a href="/tools/search/#!/?query=refseq_accession:NM_033360"><code>refseq_accession:NM_033360</code></a>. If the query is not an ID or a keyword "<a href="#phrasing">phrases</a>" can be used after the colon eg <a href="/tools/search/#!/?query=alias_gene_name:%22A-kinase%20anchor%20protein,%20350kDa%22"><code>alias_gene_name:"A-kinase anchor protein, 350kDa"</code></a>.</p>

<h2>Indexed fields</h2>
<dl class="group-spaced">
 <dt>agr</dt>
 <dd><a href="https://www.alliancegenome.org/">Alliance of Genome Resources</a> HGNC ID. This field may be found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=agr:HGNC:11998">HGNC:11998</a></dd>

<dt>alias_gene_name</dt>
 <dd><span>Other names used to refer to a gene</span>&nbsp;as seen in the "<a href="/help/symbol-report/#alias_names" target="_blank">Alias names</a>" field in the gene symbol report e.g. <a href="/tools/search/#!/?query=alias_gene_name:%22A-kinase%20anchor%20protein,%20350kDa%22">A-kinase anchor protein, 350kDa</a></dd>

<dt>alias_gene_symbol</dt>
 <dd><span>Other symbols used to refer to a gene</span>&nbsp;as seen in the "<a href="/help/symbol-report/#alias_syms" target="_blank">Alias symbols</a>" field in the gene symbol report e.g. <a href="/tools/search/#!/?query=alias_gene_symbol:BRAF1">BRAF1</a></dd>

<dt>alias_group_name</dt>
 <dd><span>Other names used to refer to a</span> group as seen within the gene group reports under the "<a href="/help/genegroup/#also_known_as" target="_blank">Also known as</a>" field e.g. <a href="/tools/search/#!/?query=alias_group_name:LPAAT">LPAAT</a></dd>

 <dt>ccds_id</dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/CCDS">Consensus CDS</a> ID. This field may be found within the "<a href="/help/symbol-report/#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=ccds_id:CCDS5863">CCDS5863</a></dd>

<dt>curator_note</dt>
 <dd>Contains additional information related to a gene symbol report that has been manually added by an HGNC curator</dd>

 <dt>ena</dt>
 <dd><a href="http://www.insdc.org">International Nucleotide Sequence Database Collaboration</a> (<a href="https://www.ncbi.nlm.nih.gov/genbank/">GenBank</a>, <a href="https://www.ebi.ac.uk/ena/">ENA</a> and <a href="http://www.ddbj.nig.ac.jp/">DDBJ</a>)<span>&nbsp;accession number(s)</span>. Found within the "<a href="/help/symbol-report/#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=ena:M95712">M95712</a></dd>
 
 <dt>ensembl_gene_id</dt>
 <dd><a href="https://www.ensembl.org">Ensembl</a> gene ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=ensembl_gene_id:ENSG00000157764">ENSG00000157764</a></dd>

<dt>gene_name</dt>
 <dd>HGNC approved name for the gene. Equates to the "<a href="/help/symbol-report/#app_name" target="_blank">Approved name</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/?query=gene_name:%22zinc%20finger%20protein%20536%22">zinc finger protein 536</a></dd>

<dt>gene_symbol</dt>
 <dd>The HGNC approved gene symbol. Equates to the "<a href="/help/symbol-report/#app_sym" target="_blank">Approved symbol</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/?query=gene_symbol:KLF4">KLF4</a></dd>

<dt>group_id</dt>
 <dd>The HGNC gene group ID which can be seen in the URL for a gene group page after the word "group" e.g. <a href="/tools/search/#!/?query=group_id:46">46</a></dd>

<dt>group_name</dt>
 <dd>The <a href="/help/genegroup/#group_name_root" target="_blank">gene group name</a> as set by the HGNC and seen at the top of the gene group reports e.g. <a href="/tools/search/#!/?query=group_name:%221-acylglycerol-3-phosphate%20O-acyltransferases%22">1-acylglycerol-3-phosphate O-acyltransferases</a></dd>

<dt>hgnc_id</dt>
 <dd><a href="/help/symbol-report/#hgnc_id" target="_blank">HGNC ID</a>.&nbsp;<span>A unique ID created by the HGNC for every approved symbol</span> e.g. <a href="/tools/search/#!/?query=hgnc_id:HGNC:1097">HGNC:1097</a></dd>

<dt>locus_group</dt>
 <dd>A group name for a set of related locus types as defined by the HGNC e.g. <a href="/tools/search/#!/?query=locus_group:%22non-coding%20RNA%22">non-coding RNA</a>.</dd>
 
 <dt>locus_type</dt>
 <dd>The <a href="/help/symbol-report/#locus_type" target="_blank">locus type</a> as set by the HGNC e.g.<a href="/tools/search/#!/?query=locus_type:%22RNA,%20long%20non-coding%22">RNA, long non-coding</a></dd>

<dt>mane_select</dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">MANE Select</a> nucleotide accession with version (i.e. NCBI RefSeq or Ensembl transcript ID and version). Found within the "<a href="/help/symbol-report/#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=mane_select:%22NM_001374258.1%22">NM_001374258.1</a> or <a href="/tools/search/#!/?query=mane_select:%22ENST00000644969.2%22">ENST00000644969.2</a></dd>

<dt>mgd_id</dt>
 <dd><a href="http://www.informatics.jax.org">Mouse genome informatics</a> database ID. Found within the "<a href="/help/symbol-report/#homologs" target="_blank">Homologs</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=mgd_id:%22MGI:88190%22">MGI:88190</a></dd>

<dt>ncbi_gene_id</dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/gene">NCBI gene</a> ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=ncbi_gene_id:673">673</a></dd>

<dt>omim_id</dt>
 <dd><a href="https://www.omim.org/">OMIM</a> ID. Found within the "<a href="/help/symbol-report/#clinical" target="_blank">Clinical resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=omim_id:164757">164757</a></dd>

<dt>page_content</dt>
 <dd>Text contained within the static web page (i.e text within news or help pages) e.g. <a href="/tools/search/#!/?query=page_content:%22human%20TBX18%20gene%22">"human TBX18 gene"</a></dd>
 
 <dt>page_title</dt>
 <dd>The title of the static web page (i.e text within news or help pages) e.g. <a href="/tools/search/#!/?query=page_title:%22TBX18%20gene%20therapy%22">"TBX18 gene therapy"</a></dd>
 
 <dt>page_url</dt>
 <dd>The URL of the indexed static web page (i.e text within news or help pages) e.g. <a href="/tools/search/#!/?query=page_url:hgnc-newsletter-winter-2012-2013">hgnc-newsletter-winter-2012-2013</a></dd>

 <dt>prev_gene_name</dt>
 <dd><span>Gene names previously approved by the HGNC for a gene</span>. Equates to the "<a href="/help/symbol-report/#prev_names" target="_blank">Previous names</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/?query=prev_gene_name:%22solute%20carrier%20family%205%20(choline%20transporter),%20member%207%22">solute carrier family 5 (choline transporter), member 7</a></dd>

 <dt>prev_gene_symbol</dt>
 <dd><span>Gene symbols previously approved by the HGNC for this gene.</span>&nbsp;Equates to the "<a href="/help/symbol-report/#prev_syms" target="_blank">Previous symbols</a>" field within the gene symbol report e.g. <a href="/tools/search/#!/?query=prev_gene_symbol:RN5S49">RN5S49</a></dd>
 
<dt>rgd_id</dt>
 <dd><a href="http://rgd.mcw.edu/">Rat genome database</a> gene ID. Found within the "<a href="/help/symbol-report/#homologs" target="_blank">Homologs</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=rgd_id:%22RGD:2981%22">RGD:2981</a></dd>

<dt>refseq_accession</dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/refseq">RefSeq</a> nucleotide accession. This field may be found within the "<a href="/help/symbol-report/#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=refseq_accession:NM_033360">NM_033360</a></dd>

<dt>root_symbol</dt>
 <dd>The <a href="/help/genegroup/#group_name_root" target="_blank">common root gene symbol</a> associated to a group if a common root symbol exists.</dd>

<dt>status</dt>
 <dd><span>Status of the symbol report, which can be either "Approved" or "Entry Withdrawn"</span> e.g. <a href="/tools/search/#!/?query=status:Approved">Approved</a></dd>

 <dt>symbol_report_tag</dt>
 <dd>The <a href="/help/symbol-report/#!/#tocAnchor-1-1" target="_blank">symbol report tags</a> are tags/labels that may appear next to the symbol at the top of a symbol report. The value must be either "Ambiguous", "Placeholder symbol" or "Stable symbol" in the case shown.</dd>

 <dt>ucsc_id</dt>
 <dd><a href="http://genome.cse.ucsc.edu">UCSC</a> gene ID. Found within the "<a href="/help/symbol-report/#gene" target="_blank">Gene resources</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=ucsc_id:%22uc002qsd.5%22">uc002qsd.5</a></dd>
 
 <dt>uniprot_id</dt>
 <dd><a href="http://www.uniprot.org/">UniProt</a> protein accession. Found within the "<a href="/help/symbol-report/#protein" target="_blank">Protein resource</a>" section of the gene symbol report e.g. <a href="/tools/search/#!/?query=uniprot_id:P00568">P00568</a></dd>
</dl>
