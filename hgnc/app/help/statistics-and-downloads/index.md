---
layout: default
title: Statistics & downloads help
date: 2016-07-21
mod_date: Thursday, July 21, 2016
author: Kristian Gray
editor: Kristian Gray
published: true
---

<h2>Statistics &amp; files</h2>
<p>The <a href="/download/statistics-and-files">Statistics &amp; downloads</a> page contains tables with breakdown statistics by locus group and locus type of the number of approved symbol reports we have within the database. The tables also contain icons shown below, which enable users to download the data in text (tsv) or JSON format, or link to our <a href="/download/custom">custom download</a> application for the chosen dataset. Genes annotated on alternative loci included in the <a href="https://www.ncbi.nlm.nih.gov/projects/genome/assembly/grc/">GRC</a> Reference Assembly are shown separately in the second table.</p>
<p>The icons are as follows:</p>
<ul>
 <li><img src="/img/icon/file/txt-file.svg" alt="text file" style="border: 0px;" class="file-icon">&nbsp;Tab delimited text file. Multple valued fields are double quoted and delimited by | within the quotes. The format of the file should be easily viewable within a spreadsheet application such as excel.</li>
 <li><img src="/img/icon/file/json-file.svg" class="file-icon" alt="json file" style="border: 0px;">&nbsp;JSON text file (no indentation or white space). Intended for loading into a JSON parser within a script or program</li>
 <li><img src="/img/icon/file/edit-file.svg" class="file-icon" alt="customized download file" style="border: 0px;">&nbsp;Link to the Custom downloads page for the locus type/group where users can specify exactly what data they wish to download.</li>
</ul>
<p>Above the tables there is a drop down menus that allow you to select a specific chromosome which will change the table statistics to show the data for the selected chromosome.</p>
<p>Beneath the tables we also have text (tsv) and JSON files for our complete HGNC dataset, our gene groups dataset and our locus specific database links set.</p>

<h2 id="Fields_within_the_tsv_and_JSON_files">Fields within the tsv and JSON files</h2>
<dl class="group-spaced">
  <dt>hgnc_id</dt>
  <dd><a href="/help/symbol-report#hgnc_id" target="_blank">HGNC ID</a>. A unique ID created by the HGNC for every approved symbol.</dd>

  <dt>symbol</dt>
  <dd>The HGNC approved gene symbol. Equates to the "<a href="/help/symbol-report#app_sym" target="_blank">Approved symbol</a>" field within the gene symbol report.</dd>

  <dt>name</dt>
  <dd>HGNC approved name for the gene. Equates to the "<a href="/help/symbol-report#app_name" target="_blank">Approved name</a>" field within the gene symbol report.</dd>

  <dt>locus_group</dt>
  <dd>A group name for a set of related locus types as defined by the HGNC (e.g. non-coding RNA).</dd>

  <dt>locus_type</dt>
  <dd>The <a href="/help/symbol-report#locus_type" target="_blank">locus type</a> as set by the HGNC.</dd>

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
  <dd>Gene symbols previously approved by the HGNC for this gene. Equates to the "<a href="/help/symbol-report#prev_syms" target="_blank">Previous symbols</a>" field within the gene symbol report.</dd>

  <dt>prev_name</dt>
  <dd>Gene names previously approved by the HGNC for this gene. Equates to the "<a href="/help/symbol-report#prev_names" target="_blank">Previous names</a>" field within the gene symbol report.</dd>

  <dt>gene_group</dt>
  <dd>The <a href="/help/genegroup#group_name_root" target="_blank">gene group name</a> as set by the HGNC and seen at the top of the gene group reports.</dd>
  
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

  <dt>entrez_id</dt>
  <dd><a href="https://www.ncbi.nlm.nih.gov/gene">NCBI gene</a> ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>

  <dt>ensembl_gene_id</dt>
  <dd><a href="https://www.ensembl.org/">Ensembl</a> gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>

  <dt>vega_id</dt>
  <dd><a href="http://vega.sanger.ac.uk/">Vega</a> gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>

  <dt>ucsc_id</dt>
  <dd><a href="http://genome.cse.ucsc.edu/">UCSC</a> gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>

  <dt>ena</dt>
  <dd><a href="http://www.insdc.org">International Nucleotide Sequence Database Collaboration</a> (<a href="https://www.ncbi.nlm.nih.gov/genbank/">GenBank</a>, <a href="https://www.ebi.ac.uk/ena/">ENA</a> and <a href="http://www.ddbj.nig.ac.jp/">DDBJ</a>) accession number(s). Found within the "<a href="/help/symbol-report#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report.</dd>

  <dt>refseq_accession</dt>
  <dd><a href="https://www.ncbi.nlm.nih.gov/refseq">RefSeq</a> nucleotide accession(s). Found within the "<a href="/help/symbol-report#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report.</dd>

  <dt>ccds_id</dt>
  <dd><a href="https://www.ncbi.nlm.nih.gov/CCDS">Consensus CDS</a> ID. Found within the "<a href="/help/symbol-report#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report.</dd>

  <dt>uniprot_ids</dt>
  <dd><a href="http://www.uniprot.org/">UniProt</a> protein accession. Found within the "<a href="/help/symbol-report#protein" target="_blank">Protein resource</a>" section of the gene symbol report.</dd>

  <dt>pubmed_id</dt>
  <dd><a href="https://www.ncbi.nlm.nih.gov/pubmed">Pubmed</a> and <a href="http://europepmc.org/">Europe Pubmed Central</a> PMID(s).</dd>

  <dt>mgd_id</dt>
  <dd><a href="http://www.informatics.jax.org/">Mouse genome informatics</a> database ID. Found within the "<a href="/help/symbol-report#homologs" target="_blank">Homologs</a>" section of the gene symbol report.</dd>

  <dt>rgd_id</dt>
  <dd><a href="http://rgd.mcw.edu/">Rat genome database</a> gene ID. Found within the "<a href="/help/symbol-report#homologs" target="_blank">Homologs</a>" section of the gene symbol report.</dd>

  <dt>lsdb</dt>
  <dd>The name of the <a href="http://www.hgvs.org/dblist/glsdb.html">Locus Specific Mutation Database</a> and URL for the gene separated by a | character, e.g. Mutations of the ATP-binding Cassette Transporter Retina|http://www.retina-international.org/files/sci-news/abcrmut.htm</dd>

  <dt>cosmic</dt>
  <dd>Symbol used within the </span><a href="http://www.sanger.ac.uk/genetics/CGP/cosmic/">Catalogue of somatic mutations in cancer</a> for the gene. (No longer updated!).</dd>

  <dt>omim_id</dt>
  <dd><a href="http://www.omim.org/">Online Mendelian Inheritance in Man (OMIM)</a>&nbsp;ID</dd>
  <dd><a href="http://www.omim.org/entry/&lt;ID&gt;" title="http://www.omim.org/entry/<ID>">http://www.omim.org/entry/&lt;ID&gt;</a></dd>

  <dt>mirbase</dt>
  <dd><a href="http://www.mirbase.org/">miRBase</a>&nbsp;ID</dd>
  <dd><a href="http://www.mirbase.org/cgi-bin/mirna_entry.pl?acc=&lt;ID&gt;" title="http://www.mirbase.org/cgi-bin/mirna_entry.pl?acc=<ID>">http://www.mirbase.org/cgi-bin/mirna_entry.pl?acc=&lt;ID&gt;</a></dd>

  <dt>homeodb</dt>  
  <dd><a href="http://homeodb.cbi.pku.edu.cn/">Homeobox Database</a>&nbsp;ID</dd>
  <dd><a href="http://homeodb.cbi.pku.edu.cn/gene_info.get?id=&lt;ID&gt;" title="http://homeodb.cbi.pku.edu.cn/gene_info.get?id=<ID>">http://homeodb.cbi.pku.edu.cn/gene_info.get?id=&lt;ID&gt;</a></dd>

  <dt>snornabase</dt>
  <dd><a href="http://www-snorna.biotoul.fr/">snoRNABase</a>&nbsp;ID</dd>
  <dd><a href="https://www-snorna.biotoul.fr//plus.php?snoid=&lt;ID&gt;" title="https://www-snorna.biotoul.fr//plus.php?snoid=<ID>">https://www-snorna.biotoul.fr//plus.php?snoid=&lt;ID&gt;</a></dd>

  <dt>bioparadigms_slc</dt>
  <dd>Symbol used to link to the&nbsp;<a href="http://www.bioparadigms.org/slc/intro.htm">SLC tables</a>&nbsp;database at bioparadigms.org for the gene</dd>
  <dd><a href="http://slc.bioparadigms.org/protein?GeneName=&lt;SYMBOL&gt;" title="http://slc.bioparadigms.org/protein?GeneName=<SYMBOL>">http://slc.bioparadigms.org/protein?GeneName=&lt;SYMBOL&gt;</a></dd>

  <dt>orphanet</dt>
  <dd><a href="http://www.orpha.net/">Orphanet</a>&nbsp;ID</dd>
  <dd><a href="http://www.orpha.net/consor/cgi-bin/OC_Exp.php?Lng=GB&amp;Expert=&lt;ID&gt;" title="http://www.orpha.net/consor/cgi-bin/OC_Exp.php?Lng=GB&amp;Expert=<ID>">http://www.orpha.net/consor/cgi-bin/OC_Exp.php?Lng=GB&amp;Expert=&lt;ID&gt;</a></dd>

  <dt>pseudogene.org</dt>
  <dd><a href="http://www.pseudogene.org/">Pseudogene.org</a>&nbsp;ID</dd>
  <dd><a href="http://tables.pseudogene.org/&lt;ID&gt;" title="http://tables.pseudogene.org/<ID>">http://tables.pseudogene.org/&lt;ID&gt;</a></dd>

  <dt>horde_id</dt>
  <dd>Symbol used within&nbsp;<a href="http://genome.weizmann.ac.il/horde/">HORDE</a>&nbsp;for the gene</dd>
  <dd><a href="http://genome.weizmann.ac.il/horde/card/index/symbol:&lt;SYMBOL&gt;" title="http://genome.weizmann.ac.il/horde/card/index/symbol:<SYMBOL>">http://genome.weizmann.ac.il/horde/card/index/symbol:&lt;SYMBOL&gt;</a></dd>

  <dt>merops</dt>
  <dd>ID used to link to the&nbsp;<a href="https://www.ebi.ac.uk/merops">MEROPS</a>&nbsp;peptidase database</dd>
  <dd><a href="https://www.ebi.ac.uk/merops/cgi-bin/pepsum?id=&lt;ID&gt;" title="https://www.ebi.ac.uk/merops/cgi-bin/pepsum?id=<ID>">https://www.ebi.ac.uk/merops/cgi-bin/pepsum?id=&lt;ID&gt;</a></dd>

  <dt>imgt</dt>
  <dd>Symbol used within&nbsp;<a href="http://www.imgt.org/">international ImMunoGeneTics information system</a></dd>
  <dd><a href="http://www.imgt.org/">http://www.imgt.org/IMGT_GENE-DB/GENElect?query=2+&lt;SYMBOL&gt;&amp;species=Homo+sapiens</a></dd>

  <dt>iuphar</dt>
  <dd>The objectId used to link to the&nbsp;<a href="http://www.guidetopharmacology.org/">IUPHAR/BPS Guide to PHARMACOLOGY</a>&nbsp;database. To link to IUPHAR/BPS Guide to PHARMACOLOGY database only use the number (only use 1 from the result objectId:1) in the example URL</dd>
  <dd><a href="http://www.guidetopharmacology.org/GRAC/ObjectDisplayForward?objectId=&lt;ID&gt;" title="http://www.guidetopharmacology.org/GRAC/ObjectDisplayForward?objectId=<ID>">http://www.guidetopharmacology.org/GRAC/ObjectDisplayForward?objectId=&lt;ID&gt;</a></dd>


  <dt>mamit-trnadb</dt>
  <dd>ID to link to the&nbsp;<a href="http://mamit-trna.u-strasbg.fr/Summary.asp">Mamit-tRNA</a>&nbsp;database</dd>
  <dd><a href="http://mamit-trna.u-strasbg.fr/mutations.asp?idAA=&lt;ID&gt;" title="http://mamit-trna.u-strasbg.fr/mutations.asp?idAA=<ID>">http://mamit-trna.u-strasbg.fr/mutations.asp?idAA=&lt;ID&gt;</a></dd>

  <dt>cd</dt>
  <dd>Symbol used within the&nbsp;<a href="http://www.hcdm.org/">Human Cell Differentiation Molecule database</a>&nbsp;for the gene</dd>
  <dd><a href="http://www.hcdm.org/index.php?option=com_molecule&amp;cdnumber=&lt;SYMBOL&gt;" title="http://www.hcdm.org/index.php?option=com_molecule&amp;cdnumber=<SYMBOL>">http://www.hcdm.org/index.php?option=com_molecule&amp;cdnumber=&lt;SYMBOL&gt;</a></dd>

  <dt>lncrnadb</dt>
  <dd><a href="http://www.lncrnadb.org/">lncRNA Database</a>&nbsp;ID - Resource is now defunct.</dd>
  <dd><a href="http://www.lncrnadb.org/&lt;ID&gt;" title="http://www.lncrnadb.org/<ID>">http://www.lncrnadb.org/&lt;ID&gt;</a></dd>

  <dt>enzyme_id</dt>
  <dd>
    <p><a href="http://enzyme.expasy.org/">ENZYME</a>&nbsp;EC accession number</p>
    <p><a href="http://enzyme.expasy.org/EC/&lt;EC" title="http://enzyme.expasy.org/EC/<EC">http://enzyme.expasy.org/EC/&lt;EC ACCESSION NUMBER&gt;</a></p>
  </dd>

  <dt>intermediate_filament_db</dt>
  <dd>ID used to link to the&nbsp;<a href="http://www.interfil.org/">Human Intermediate Filament Database</a></dd>
  <dd><a href="http://www.interfil.org/">http://www.interfil.org/details.php?id=&lt;ID&gt;</a></dd>
  
  <dt>agr</dt>
  <dd>The HGNC ID that the <a href="https://www.alliancegenome.org/">Alliance of Genome Resources (AGR)</a> have linked to their record of the gene. Use the HGNC ID to link to a AGR gene report.</dd>
  <dd><a href="https://www.alliancegenome.org/gene/HGNC:1097">http://www.interfil.org/details.php?id=&lt;HGNC ID&gt;</a></dd>

  <dt>lncipedia</dt>
  <dd>The gene symbol used for a gene report within LNCipedia - A comprehensive compendium of human long non-coding RNAs.</dd>
  <dd><a href="http://lncipedia.org/db/gene/HOTAIR">http://lncipedia.org/db/gene/&lt;Gene Symbol&gt;</a></dd>

  <dt>mane_select</dt>
  <dd>NCBI and Ensembl transcript IDs/acessions including the version number for one high-quality representative transcript per protein-coding gene that is well-supported by experimental data and represents the biology of the gene. The IDs are delimited by |.</dd>
  <dd>
    <a href="https://www.ncbi.nlm.nih.gov/nuccore/NM_001374258.1">
      https://www.ncbi.nlm.nih.gov/nuccore/&lt;NCBI transcript ID&gt;
    </a>
    or
    <a href="https://www.ensembl.org/homo_sapiens/Transcript/Summary?db=core&t=ENST00000644969">
      https://www.ensembl.org/homo_sapiens/Transcript/Summary?db=core&t=&lt;Ensembl transcript ID&gt;
    </a>
  </dd>

  <dt>gencc</dt>
  <dd>
    The HGNC ID used within the GenCC database as the unique identifier of their gene reports within the
    <a href="https://thegencc.org/">
      GenCC
    </a>
    database.
  </dd>
  <dd>
    <a href="https://search.thegencc.org/genes/HGNC:1097">https://search.thegencc.org/genes/&lt;HGNC ID&gt;</a>
  </dd>
</dl>
