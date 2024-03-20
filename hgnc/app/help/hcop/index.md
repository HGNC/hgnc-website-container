---
layout: default
title: HCOP help
date: 2016-07-20
mod_date: Tuesday, June 19, 2018
author: Kristian Gray
editor: Kristian Gray
published: true
---

The **HGNC Comparison of Orthology Predictions (HCOP)** search is a tool that integrates and displays the orthology assertions predicted for a specified human gene, or set of human genes, by [eggNOG][1], [Ensembl Compara][2], [HGNC][3], [HomoloGene][4], [Inparanoid][5], [NCBI Gene Orthology][31], [OMA][6], [OrthoDB][7], [OrthoMCL][8], [Panther][9], [PhylomeDB][10], [PomBase][32], [TreeFam][11] and [ZFIN][12]. An indication of the reliability of a prediction is provided by the number of databases which concur. HCOP was originally designed to show orthology predictions between human and mouse, but has been expanded to include data from chimp, macaque, rat, dog<sup>*</sup>, horse, cattle, pig, opossum, platypus, chicken, anole lizard, xenopus, zebrafish, _C. elegans_, _Drosophila_,  _S. cerevisiae,_ and _S. pombe_ meaning that there are currently 19 genomes available for comparison in HCOP.


<sup>*</sup>In release 105 of Ensembl the default dog assembly was changed from CanFam3.1 (a boxer) to ROS_Cfam_1.0 (a labrador retriever). As HCOP aims to be as comprehensive as possible it will include orthology data predicted using sequences from both dog genome assemblies until all the orthology sources have updated to use the Ros_Cfam_1.0 assembly data, at which point orthology predictions from CanFam3.1 will be retired. HCOP results use two different dog icons to allow users to easily distinguish which assembly the orthology prediction comes from. 
 

## Using the search

Orthology assertions can be obtained for a gene by searching with its Ensembl gene identifier or its NCBI Gene identifier. For species with either a model organism or nomenclature database you can also search with an approved gene symbol, an approved gene name or the gene identifier from that database. The species of the query gene must be selected using the drop down menu in the "Search for ortholog(s) between;" section of the form, and one or more species for which you wish to see orthology data should be selected using the species check boxes just below this. If your query is not a human gene you will only be able to identify orthologs beween the species you have provided gene information for and human. In the latest version of HCOP you can now specify which orthology sources you wish to see represented in the results. To include or exclude particular sources use the checkboxes in the 'include orthologs from' section of the form. If you choose to exclude a certain source then orthologs assignments made based **only** on evidence from that source will be excluded from the result set. You will still see assignments made by the excluded source appearing in results where the orthology assignment is supported by one or more of the other ortholog sources you have selected to use for the search. Not all sources have data for every species see the section on 'origins of the data' to find out what data are available. The results provide basic data about the query and its predicted homologs as well as a list of databases that support the assertion and links to further information.

The consensus orthology assertions for multiple genes can be viewed simultaneously by searching with a list of query terms, separated by commas, newlines or spaces. This list may either be pasted into the 'enter identifier(s)' box or uploaded as a file using the 'upload file' option on the form. If you have entered information into the 'enter identifiers' text box but then decide you would rather upload a file containing your data you must either delete the data in the text box or clear the form using the 'reset' button before uploading your file of data.

If provided with a list of terms (either comma, space or newline delimited), HCOP searches with each term in turn e.g. ABCA1 ABCA2 ABCA3. A separate result panel will appear for each query term that produces a result. If more than one query term was supplied the results sections may be scrollable.

HCOP supports wild cards. Use _ to substitute for a single character and * or % to substitute for 1 or more characters. For example ABCA* fetches all genes beginning ABCA, while ABCA_ fetches only ABCA1 to ABCA9. It is not advisable to start a query with a wildcard as the database will not be able to use its indexes and the search will be slow.

Searches are case insensitive. The 'HGNC:', 'VGNC:', 'MGI:', 'RGD:', 'ZFIN', 'SGD:', 'XENBASE', 'BGD:' or 'CGNC:' database identifier prefixes are not required, but the search will work whether they are included or not.

## Search results

The latest version of HCOP has changed the way in which the results are displayed to make it more user friendly. Each query term that has an ortholog assignment in one or more of the ortholog species selected will have a results panel like this:

![Example HCOP result](/img/screenshot/hcop/hcop-result-946x622.png)

At the top of the results panel in the blue section you will see data relating to the query term you supplied. Below this you will see a section for each ortholog that has been returned. For the both the query and orthologs you should see:

**Gene symbol**

This will either be prefixed with 'Approved symbol' to indicate that the symbol was assigned by a nomenclature committee or with 'Gene symbol' to indicate that it is not an approved symbola non-approved symbol may in some cases be listed as 'Unknown'. If you hover your mouse over the information icon to the left of the symbol a popup will tell you where we got the symbol data from.

**Gene name**

Again this will be prefixed with 'Approved name' to indicate that the name was assigned by a nomenclature committee or with 'Gene name' to indicate that this is not an approved name. If you hover your mouse over the information icon to the left of the name a popup will tell you where we got the name data from.

**Locus type**

This is the locus type of the gene; if you hover your mouse over the information icon to the left of the name a popup will tell you where we got the locus type information from.

**Chromosomal location**

Indicates the cytogenetic location of the gene or region on the chromsome. In the absence of that information one of the following may be listed:

  <ul>
    <li><strong>not on reference assembly</strong> - named gene is not annotated on the current version of the Genome Reference Consortium human reference assembly; may have been annotated on previous assembly versions or on a non-reference human assembly</li>
    <li><strong>unplaced</strong> - named gene is annotated on an unplaced/unlocalized scaffold of the human reference assembly</li>
    <li><strong>reserved</strong> - named gene has never been annotated on any human assembly</li>
  </ul>
  
**Gene resources**

Links to the gene in its model organism or nomenclature database, Ensembl and NCBI Gene where applicable.

For each ortholog gene you will also see a section labelled 'Assertion derived from:' that contains a series of icons. These icons represent the ortholog sources that support this orthology assignement. Clicking on the icon will take you to the entry for that gene in the orthology database, while hovering over the icon will give you the full name of the ortholog data source.

## Origins of the data

The data behind HCOP is stored in a MySQL database to allow for rapid querying. Each orthology assignment is stored as a pair of genes, with mapped database identifiers and basic gene data as well as a list of associated databases that support that assertion. The data in HCOP is updated weekly by running a pipeline that first works out if we have new data from any of our orthology sources and then updates the data as required. We currently import **gene data** from:

- Ensembl
- HGNC
- MGI
- NCBI Gene
- PomBase
- RGD
- SGD
- VGNC
- WormBase
- Xenbase &amp;
- ZFIN

These data are used to ensure that we have the current approved gene symbols, names, locus types and location information from the appropriate nomenclature or model organism database. For those species without a nomenclature committee (currently this applies to chimp, macaque, dog, horse, cattle, pig, opossum and platypus) or where a nomenclature resource exists but gene data are not available (anole lizard) in a form we can use in our pipeline we take this information from the NCBI Gene database or from Ensembl if the gene in question can not be mapped to an NCBI Gene identifier.

**Orthology data** are imported from various sources, the table below details the sources we use, the current version of the data and the species this applies to:

<table class="table">
  <thead>
    <tr>
      <th>Orthology Source</th>
      <th>Version</th>
      <th>Species data applies to</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>eggNOG</td>
      <td>Version 5.0</td>
      <td>All species except horse</td>
    </tr>
    <tr>
      <td>Ensembl</td>
      <td>Release 109</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>HGNC</td>
      <td>N/A</td>
      <td>Human and mouse</td>
    </tr>
    <tr>
      <td>HomoloGene</td>
      <td>Release 68</td>
      <td>Human, chimp, macaque, mouse, rat, dog, cattle, chicken, xenopus, zebrafish, C. elegans, fruitfly, S. cerevisiae &amp; S. pombe</td>
    </tr>
    <tr>
      <td>Inparanoid</td>
      <td>Version 8.0</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>OMA</td>
      <td>Release November 2022</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>OrthoDB</td>
      <td>Version 11</td>
      <td>Human, chimp, macaque, mouse, rat, dog, cat, horse, cattle, pig, opossum, platypus, chicken, anole lizard, xenopus, zebrafish, C. elegans &amp; fruitfly</td>
    </tr>
    <tr>
      <td>OrthoMCL</td>
      <td>Version 6.15</td>
      <td>Human, mouse, dog, chicken, xenopus, zebrafish, C. elegans, fruitfly, S. cerevisiae &amp; S. pombe</td>
    </tr>
    <tr>
      <td>NCBI gene orthology</td>
      <td>N/A</td>
      <td>All species except C. elegans, fruitfly, S. cervisiae &amp; S. pombe</td>
    </tr>
    <tr>
      <td>Panther</td>
      <td>Version 17.0</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>PhylomeDB</td>
      <td>Version 4, data are taken from phylome 514</td>
      <td>Human, chimp, macaque, mouse, rat, dog, cattle, opossum, platypus, chicken, xenopus, zebrafish, C. elegans, fruitfly, S. cerevisiae &amp; S. pombe</td>
    </tr>
    <tr>
      <td>PomBase</td>
      <td>N/A</td>
      <td>Human &amp; S. pombe</td>
    </tr>
    <tr>
      <td>TreeFam</td>
      <td>Release 9.0</td>
      <td>All species except cat &amp; S. pombe</td>
    </tr>
    <tr>
      <td>ZFIN</td>
      <td>N/A</td>
      <td>Human &amp; zebrafish</td>
    </tr>
  </tbody>
</table>

For versioned orthology sources the pipeline used for updating HCOP will detect that the version of the data has changed and update the data accordingly. For those ortholog sources where no data version is specified the data will be updated each time the HCOP pipeline is run (currently weekly), so that HCOP will never be more than one week out of sync with the data source.

If there is an orthology source that you would like to see in HCOP please contact us via our [feedback form][30] and we will see if it is possible for it to be incorporated.

## Linking to a HCOP result

It is now possible to go directly to an HCOP result using a URL with set parameters; this enables you to add links to our HCOP results within your own web applications. Use the following URL template:

> https://www.genenames.org/tools/hcop/#!/?q=<strong>&lt;query&gt;</strong>&qtype=<strong>&lt;query type&gt;</strong>&qtax_id=<strong>&lt;query NCBI taxon ID&gt;</strong>&ttax_id=<strong>&lt;target species NCBI taxon ID&gt;</strong>&submit=true
>
> e.g. Probable chimp and macaque orthologs of a human gene with the approved symbol of BRCA2.  
> [https://www.genenames.org/tools/hcop/#!/?q=BRCA2&qtype=symbol&qtax_id=9606&ttax_id=9598&ttax_id=9544&submit=true][33]
>
> **or**
>
> Probable human orthologs of the chimp gene with the Ensembl gene ID of ENSPTRG00000005766.  
> [https://www.genenames.org/tools/hcop/#!/?q=ENSPTRG00000005766&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=true][34]

Below is a table that will help you to fill in the ‘query type’ and taxon IDs. If the qtax_id is not human (9606) then only one ttax_id can be used and must be 9606.

<table class="table">
  <thead>
    <tr>
      <th>Species</th>
      <th>NCBI taxon ID</th>
      <th>Allowed query types for species</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Human</td>
      <td>9606</td>
      <td>symbol, name, ensembl (i.e Ensembl gene ID), egene (i.e NCBI gene ID), hgnc (i.e HGNC ID)</td>
    </tr>
    <tr>
      <td>Chimp</td>
      <td>9598</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Macaque</td>
      <td>9544</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Mouse</td>
      <td>10090</td>
      <td>symbol, name, ensembl, egene, mgi (i.e MGI ID)</td>
    </tr>
    <tr>
      <td>Rat</td>
      <td>10116</td>
      <td>symbol, name, ensembl, egene, rgd (i.e RGD ID)</td>
    </tr>
    <tr>
      <td>Dog</td>
      <td>9615</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Cat</td>
      <td>9685</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Horse</td>
      <td>9796</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Cattle</td>
      <td>9913</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Pig</td>
      <td>9823</td>
      <td>symbol, name, ensembl, egene, vgnc (i.e VGNC ID)</td>
    </tr>
    <tr>
      <td>Opossum</td>
      <td>13616</td>
      <td>ensembl, egene</td>
    </tr>
    <tr>
      <td>Platypus</td>
      <td>9258</td>
      <td>ensembl, egene</td>
    </tr>
    <tr>
      <td>Chicken</td>
      <td>9031</td>
      <td>symbol, name, ensembl, egene</td>
    </tr>
    <tr>
      <td>Anole lizard</td>
      <td>28377</td>
      <td>ensembl, egene</td>
    </tr>
    <tr>
      <td>Xenopus</td>
      <td>8364</td>
      <td>symbol, name, ensembl, egene, xenbase (i.e XENBASE ID)</td>
    </tr>
    <tr>
      <td>Zebrafish</td>
      <td>7955</td>
      <td>symbol, name, ensembl, egene, zfin (i.e ZFIN ID)</td>
    </tr>
    <tr>
      <td>C.elegans</td>
      <td>6239</td>
      <td>symbol, name, ensembl, egene, wormbase (i.e WormBase ID)</td>
    </tr>
    <tr>
      <td>Fruitfly</td>
      <td>7227</td>
      <td>symbol, name, ensembl, egene, flybase (i.e FlyBase ID)</td>
    </tr>
    <tr>
      <td>S.cerevisiae</td>
      <td>4932</td>
      <td>symbol, name, ensembl, egene, sgd (i.e SGD ID)</td>
    </tr>
    <tr>
      <td>S.pombe</td>
      <td>284812</td>
      <td>ensembl, pombase (i.e PomBase ID)</td>
    </tr>
  </tbody>
</table>

## Using the Bulk downloads tool

For your convenience we have pre-calculated some files of HCOP data that you can download from our [FTP site][13]. You have the option of getting a file containing human and ortholog data from a single species, or human and ortholog data from all HCOP species in a single file. For the human - single ortholog species files the '6 Column' output returns the raw assertions, Ensembl gene IDs and Entrez Gene IDs for human and one other species, while the '15 Column' output includes additional information such as the chromosomal location, accession numbers and where possible references the approved gene nomenclature.

The files containing all species ortholog data have an additional column at the start giving the taxon id for each ortholog species.

## Referencing the HGNC Comparison of Orthology Predictions search tool

If you use this tool or the '[Bulk Downloads][14]' in published work please reference:

- Yates B, Gray KA, Jones TEM, Bruford EA. Updates to HCOP: the HGNC comparison of orthology predictions tool. Brief Bioinform. 2021 May 6. PMID: [33959747][36] DOI: [10.1093/bib/bbab155][37]
- Wright MW, Eyre TA, Lush MJ, Povey S and Bruford EA. **HCOP: The HGNC Comparison of Orthology Predictions Search Tool.** Mamm Genome. 2005 Nov; 16(11):827-828. PMID:[16284797][15] [**PDF**][16]
- Eyre TA, Wright MW, Lush MJ and Bruford EA. **HCOP: a searchable database of human orthology predictions.** Brief Bioinform. 2007 Jan;8(1):2-5. PMID:[16951416][17]
- Seal RL, Gordon SM, Lush MJ, Wright MW, Bruford EA. **genenames.org: the HGNC resources in 2011.** Nucleic Acids Res. 2011 Jan;39(Database issue):D519-9. PMID: [20929869][18] [**PDF**][19]

## Image credits

Images used in HCOP are either used with permission from the image owner, or are in the public domain.

- Species images are taken from Ensembl, see [here][20] for more details.
- The [MGI][21] logo is used with their permission
- The [RGD][22] logo is used with their permission
- The [ZFIN][23] logo is used with their permission
- The [Ensembl][24] logo is used with their permission
- The Homologene and NCBI logos are used with permission of the [NCBI][25]
- The [Inparanoid][26] logo is used with their permission
- The [OMA][6] logo is used with their permission
- The [OrthoDB][27] logo is used with their permission
- The [Panther][28] logo is used with their permission
- The [PomBase][32] logo is used with their permission
- The [Treefam][29] logo is used with their permission
- The [WormBase][35] logo is used with their permission

[1]: http://eggnog5.embl.de/#/app/home
[2]: https://www.ensembl.org/info/genome/compara/index.html
[3]: /
[4]: https://www.ncbi.nlm.nih.gov/homologene
[5]: http://inparanoid8.sbc.su.se/cgi-bin/index.cgi
[6]: https://omabrowser.org/
[7]: https://orthodb.org
[8]: https://orthomcl.org
[9]: http://www.pantherdb.org/
[10]: http://phylomedb.org/
[11]: http://www.treefam.org
[12]: https://zfin.org/
[13]: //app.globus.org/file-manager?origin_id=47772002-3e5b-4fd3-b97c-18cee38d6df2&origin_path=%2Fpub%2Fdatabases%2Fgenenames%2Fhcop%2F
[14]: /tools/hcop
[15]: https://www.ncbi.nlm.nih.gov/pubmed/16284797?dopt=Abstract
[16]: /files/PMID16284797.pdf
[17]: https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=pubmed&cmd=Retrieve&dopt=AbstractPlus&list_uids=16951416&query_hl=6&itool=pubmed_docsum
[18]: https://www.ncbi.nlm.nih.gov/pubmed/20929869
[19]: /files/PMID20929869.pdf
[20]: https://www.ensembl.org/info/about/image_credits.html
[21]: http://www.informatics.jax.org/
[22]: https://rgd.mcw.edu/
[23]: https://zfin.org/
[24]: https://www.ensembl.org/index.html
[25]: https://www.ncbi.nlm.nih.gov/
[26]: http://inparanoid8.sbc.su.se/cgi-bin/index.cgi
[27]: https://orthodb.org
[28]: http://www.pantherdb.org/
[29]: http://www.treefam.org/
[30]: /contact/feedback/
[31]: https://www.ncbi.nlm.nih.gov/books/NBK3841/#EntrezGene.General_Gene_Information
[32]: https://www.pombase.org/
[33]: //www.genenames.org/tools/hcop/#!/?q=BRCA2&qtype=symbol&qtax_id=9606&ttax_id=9598&ttax_id=9544&submit=true
[34]: //www.genenames.org/tools/hcop/#!/?q=ENSPTRG00000005766&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=true
[35]: https://wormbase.org
[36]: https://pubmed.ncbi.nlm.nih.gov/33959747/
[37]: https://doi.org/10.1093/bib/bbab155
