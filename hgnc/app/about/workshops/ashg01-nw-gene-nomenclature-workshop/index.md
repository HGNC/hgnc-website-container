---
layout:     default
title:      ASHG01 Nomenclature Workshop (ASHG01-NW)
date:       2016-05-12
mod_date:   Thursday, May 12, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---
<p class="text-danger">This is an archived page. The information displayed has not been updated.</p>
<p>
  <strong>Friday October 12, 2001</strong><br/>
  <strong>San Diego</strong><br/>
  <strong>The Convention Center - Room 14A</strong><br/>
  <strong>14:00-18:00</strong><br/>
</p>

<h2>Agenda</h2>
<dl class="dl-horizontal">
  <dt>14:00 - 14:30</dt><dd>Introduction of Proposed Guidelines</dd>
  <dt>14:30 - 15:30</dt><dd>Discussion of Guidelines</dd>
  <dt>15:30 - 16:00</dt><dd>Refreshments</dd>
  <dt>16:00 - 17:30</dt><dd>Further Discussion of Guidelines</dd>
  <dt>17:30 - 18:00</dt><dd>Agreement of Proposed Guidelines and alterations</dd>
</dl>

<h2>Summary</h2>
<p><small>Summary of "The Proposal of New Human Gene Nomenclature Guidelines"</small></p>
<h3>Participants</h3>
<p>Cindy Smith (MGD), Hester Wain (HGNC), Sue Povey (HGNC), Elspeth Bruford (HGNC), Cara Hunsberger (Molecular Therapy and Genomics), Donna Maglott (NCBI/LocusLink), Stephen Scherer (HGAC), Panos Deloukas (Sanger), Gerard Manning (Kinases, Sugen), Chris Porter (GDB), Alan Scott (OMIM), Kim Pruitt (Ref_Seq), Lucy Osborne (WBS Region), Lap-Chee Tsui (HUGO).</p>

<p>
  Updates from this meeting have now been incorporated into the <a href="/about/guidelines">guidelines</a>.
</p>
<p>A list of the issues discussed and actions recommended is detailed below:</p>
<ul>
 <li>Definition of a gene: Does this include objects which are never transcribed?&nbsp; Yes, pseudogenes.</li>
 <li>Would we change any gene symbols retrospectively to conform with the new guidelines? No.</li>
 <li>Definition of a locus:&nbsp;&nbsp; There was much discussion about this, and no agreement was reached, so for the meantime we will maintain the MGD definition.</li>
 <li>Antisense and intronic transcripts are given their own symbol in the mouse, not one that reflects the other gene.&nbsp; Antisense genes in human will only be assigned an AS suffix if there is proven regulatory function but no other known structure or function on which to base a gene name.&nbsp;&nbsp; Genes of unknown function on the opposite strand which have no proven regulatory function should be assigned the suffix <span style="color: #ff0000;">OS</span> for "opposite strand".</li>
 <li>Anonymous gene families: MGD are proposing an alternative to the <span style="color: #ff0000;">FAM</span> scheme (using <span style="color: #ff0000;">GG</span> for gene grouping).&nbsp; We are looking into this.</li>
 <li>Aliases: All known aliases should be added to the gene entry including&nbsp; those used for proteins.&nbsp; The accession ID for each alias is not currently stored in Genew.</li>
 <li>Pseudogene symbol: An alternative of <span style="color: #ff0000;">PS</span> instead of <span style="color: #ff0000;">P</span> was suggested to make pseudogenes more easily identifiable in searches.&nbsp; However, it was felt this would be no better than P and that information is required from another field i.e. name or function, to ascertain whether the object was a pseudogene.&nbsp; We may be able to introduce a function field to the Genew database in the future.&nbsp; The change in numbering system was discussed and it was agreed to maintain already used systems but to encourage authors when submitting new families of pseudogenes to identify each with its own number and then the suffix<span style="color: #ff0000;">P</span>.</li>
 <li>The reason for not approving unique symbols such as <span style="color: #ff0000;">RING</span># and <span style="color: #ff0000;">BING</span># was also discussed.&nbsp; These are not approved because the symbols have seriously misled a number of scientists into believing that these genes are related when they are not.&nbsp;<span style="color: #ff0000;">C#orf</span>symbols were suggested as a reasonable temporary solution to this type of problem.</li>
 <li>Orthologous genes:&nbsp; Genes which are initially identified in another organism e.g. mouse, will usually be assigned&nbsp; the same symbol in human.&nbsp; However, we do add the original organism to the gene name.&nbsp; It was decided that we would update all previously assigned gene names that indicated organism orthology in a consistent manner to improve database searching.&nbsp; Thus, all gene names containing organism specifications will now indicate the organism in parentheses at the end of the gene name e.g.<span style="color: #ff0000;">DEF6</span> for "differentially expressed in FDCP (mouse homolog) 6" will become: "differentially expressed in FDCP 6 (mouse)".</li>
 <li>Ribosomal RNA gene symbols: We are looking into guidelines for these symbols.</li>
 <li>LocusXRef:&nbsp; This is the private database that HGNC edits which exports directly to LocusLink.&nbsp; At present, to maintain confidentiality, we sometimes have to create a new entry even if the gene sequence already has an entry.&nbsp; We are investigating other alternatives to generating two gene records that then subsequently need to be merged.</li>
 <li>Ref_Seq: There was a query regarding the identification of the sequence used by Ref_Seq.&nbsp; HGNC maintains its own archived copy of the submitted sequence with each gene symbol.</li>
</ul>

<h2>Draft Guidelines for Human Gene Nomenclature - 2001</h2>
<p>The Draft Guidelines were updated on 17 and 21 September and 3 October 2001, updates shown in <span style="color: #ff0000;">red</span><span style="color: #000000;">; recent updates (1 November) from the workshop and other sources are shown in</span><span style="color: #cc33cc;">pink</span><span style="color: #000000;">.&nbsp;</span><span style="color: #ff0000;">&nbsp;</span><br>
Please note that not all browsers support the fonts used in this document, this is particularly pertinent when viewing the Greek-Latin letter conversion table.</p>
<h3>Introduction</h3>
<p>Guidelines for human gene nomenclature were first published in 1979 by <a href="#/#Shows_1979">Shows et al.</a> when the Human Gene Nomenclature Committee was first given the authority to approve and implement human gene names and symbols. Updates of these guidelines were published in 1987 (<a href="#/#Shows_1987">Shows et al.</a>), 1995 (<a href="#/#McAlpine">McAlpine P</a>) and 1997 (<a href="#/#White_1997">White et al</a>.). With the recent publications of the complete human genome sequence there is an estimated total of 26,000-40,000 genes, as suggested by the International Human Genome Sequencing Consortium (<a href="#/#Lander">2001</a>) and Venter et al. (<a href="#/#Venter">2001</a>). Thus, the guidelines have been updated to accommodate their application to this wealth of information although symbols are still only assigned when required for communication about genes.</p>
<p>The philosophy of the HGNC remains "that gene nomenclature should evolve with new technology rather than be restrictive as sometimes occurs when historical and single gene nomenclature systems are applied" (<a href="#/#Shows_1987">Shows et al 1987</a>).</p>

<h3>Summary</h3>
<blockquote>
  <div>
    1. Each approved gene symbol must be unique.<br>
    2. Symbols are short-form representations (or abbreviations) of the descriptive gene name.<br>
    3. Symbols should only contain Latin letters and Arabic numerals.<br>
    4. Symbols should not contain punctuation.<br>
    5. Symbols should not end in "G" for gene.<br>
    6. Symbols do not contain any reference to species e.g. "h" for human.
  </div>
</blockquote>

<h4>1. Criteria for symbol assignment</h4>
<p><span style="text-decoration: underline;">Gene</span><br>
A gene is defined as: "a DNA segment that contributes to phenotype/function. In the absence of demonstrated function a gene may be characterized by sequence, transcription or homology".&nbsp; The overwhelming majority of objects named by HGNC are in this category.</p>
<p><span style="text-decoration: underline;">Locus</span><br>
The word locus is not a synonym for gene and refers to a map position. A more precise definition is given in the <a href="http://www.informatics.jax.org/mgihome/nomen/gene.shtml#genenom">Rules and Guidelines from the International Committee on Standardized Genetic Nomenclature for Mice</a> which states: "A locus is a point in the genome, identified by a marker, which can be mapped by some means. It does not necessarily correspond to a gene; it could, for example, be an anonymous non-coding DNA segment or a cytogenetic feature. A single gene may have several loci within it (each defined by different markers) and these markers may be separated in genetic or physical mapping experiments. In such cases, it is useful to define these different loci, but normally the gene name should be used to designate the gene itself, as this usually will convey the most information."</p>
<p><span style="text-decoration: underline;">Chromosome Region</span><br>
In the context of gene nomenclature this is defined as a genomic region which has been associated with a particular syndrome or phenotype, particularly when there is a possibility that several genes within it may be involved in the phenotype. Designation of such regions may be requested by the scientific community and approved by HGNC e.g.&nbsp; etc. <span style="color: #cc33cc;"><em>ANCR</em> "Angelman syndrome chromosome region" and <em>CECR</em> "cat eye syndrome chromosome region".</span></p>
<p>Symbols may therefore be assigned to the following:</p>
<ul>
 <li>Clearly defined phenotypes shown to be inherited <span style="color: #cc33cc;">predominantly</span> as monogenic Mendelian traits e.g. <em>BBS1</em> "Bardet-Biedl syndrome 1".</li>
 <li>Unidentified genes contributing to a complex trait shown by linkage or association with a known marker e.g. <em>IDDM6</em> "insulin-dependent diabetes mellitus 6".</li>
 <li>Cloned segments of DNA with sufficient structural, functional, and expression data to identify them as transcribed entities e.g. <em>COX8</em> "cytochrome c oxidase subunit VIII".</li>
 <li>Non-functional copies of genes (pseudogenes) e.g. <em>IL9RP1</em> "interleukin 9 receptor pseudogene 1".</li>
 <li>Genes encoded by the opposite (antisense) strand <span style="color: #ff0000;">that overlap</span> a known gene e.g. <em>IGF2AS</em> "insulin-like growth factor 2, antisense".</li>
 <li>Transcribed but untranslated <span style="color: #cc33cc;">functional</span> DNA segments e.g. <em>XIST</em>&nbsp; "X (inactive)-specific transcript".</li>
 <li>Cellular phenotypes from which the existence of a gene or genes can be inferred e.g. <em>LOH18CR1</em> "loss of heterozygosity, 18, chromosomal region 1".</li>
 <li>EST clusters which suggest a putative gene e.g. <em>C1orf1</em> "chromosome 1 open reading frame 1".</li>
 <li>Fragments of expressed sequence will be designated a D-number by <a href="http://gdbwww.gdb.org/gdb/">GDB</a> (the Genome Database) e.g. <em>DXYS155E</em> (<a href="#/#Appendix_1">Appendix 1</a>)</li>
 <li>Polycistronic genes generated from a single mRNA, but with independent coding sequence, physically separable and non-overlapping with other coding sequence giving independent gene products e.g. <em>SNURF</em> "SNRPN upstream reading frame" and <em>SNRPN</em> "small nuclear ribonucleoprotein polypeptide N".</li>
 <li>Genes of unknown function which share highly similar sequences e.g. <em>FAM7A1</em> "family with sequence similarity 7, member A1" etc.</li>
 <li>Predicted genes (<em>in silico</em>) which show a high degree of sequence homology to well characterised genes will be assigned the same symbol with an "L" for like e.g. <em>TCP10L</em>&nbsp; "t-complex 10 (a murine tcp homolog)-like".</li>
 <li>Intronic transcripts <span style="color: #ff0000;">(on the same DNA strand)</span> will be assigned separate symbols, usually relating to the gene in which they reside e.g. <em>COPG2IT1</em> "coatomer protein complex, subunit gamma 2, intronic transcript 1".</li>
</ul>
<p>Gene symbols will not usually be assigned to alternative transcripts or <span style="color: #ff0000;">to</span> genes predicted solely from <em>in silico</em> data (with no other supporting evidence <span style="color: #ff0000;">e.g. significant homology to a characterised gene</span>).</p>

<h4>2. Gene symbols</h4>
<p>Human gene symbols are designated by upper-case Latin letters or by a combination of upper-case letters and Arabic numerals, with the exception of the C#orf# symbols. Symbols should be short in order to be useful, and should not attempt to represent all known information about a gene (<a href="#/#White%201998">White et al. 1998</a>). <span style="color: #ff0000;">Symbols should be inoffensive and should not spell words or match abbreviations that would cause problems with database searching e.g. DNA.&nbsp;</span>Ideally, symbols should be no longer than six characters in length. New symbols must not duplicate existing approved gene symbols in either the human (<a href="/cgi-bin/search">Genew</a>: Human Gene Nomenclature Database) or the mouse (<a href="http://www.informatics.jax.org/">MGD</a>) databases.</p>
<ul>
 <li>The initial character of the symbol should always be a letter. Subsequent characters may be other letters, or if necessary, Arabic numerals.</li>
 <li>All characters of the symbol should be written on the same line; no superscripts or subscripts may be used.</li>
 <li>No Roman numerals may be used. Roman numbers in previously used symbols should be changed to their Arabic equivalents.</li>
 <li>Greek letters are not used in gene symbols. All Greek letters should be changed to letters in the Latin alphabet (<a href="#/#Table%201:%20Greek-to-Latin%20alphabet%20conversion">App 2: Table 1</a>). Note that such gene symbols will then appear in lists in the order of the Latin alphabet.</li>
 <li>A Greek letter prefixing a gene name must be changed to its Latin alphabet equivalent and placed at the end of the gene symbol. This permits alphabetical ordering of the gene in listings with similar properties, such as substrate specificities e.g. <em>GLA</em> "galactosidase, alpha"; <em>GLB</em> "galactosidase, beta".</li>
 <li>No punctuation may be used, with the exception of the HLA,&nbsp; immunoglobulin and T cell receptor gene symbols (which may be hyphenated). <span style="color: #ff0000;">The HLA symbols are assigned by the WHO Nomenclature Committee for Factors of the HLA System (<a href="#/#Marsh">Marsh et al 2001</a>) via the <a href="http://www.anthonynolan.com/HIG/">IMGT/HLA</a> database</span> (<a href="#/#Robinson">Robinson et al. 2001</a>). The immunoglobulin and <span style="color: #cc33cc;">T cell receptor gene</span> symbols are assigned by the <span style="color: #cc33cc;">IMGT Nomenclature Committee</span> via the <a href="http://imgt.cnusc.fr:8104/">IMGT/LIGM</a> database (<a href="#/#Lefranc">Lefranc 2001</a>).</li>
 <li>Gene symbols will not usually be assigned to alternative transcripts. However, if a community working on a group of genes has a need for nomenclature where there are multiple small coding sequences which can be combined to form a number of different larger products then these coding sequences may be assigned symbols e.g.&nbsp; <em>PCDHA1</em> "protocadherin alpha 1" and <em>PCDHA2</em> "protocadherin alpha 2" and <span style="color: #cc33cc;"><em>UGT1A1</em> "UDP glycosyltransferase 1 family, polypeptide A1" to <em>UGT1A13</em> representing 13 distinct gene symbols because there are 13 distinct promoter/first exons of the UDP glucuronosyltransferase-1 gene, spanning &gt;500 kb, in which about one-half of the enzyme (including catalytic specificity) is encoded by exons 1 and the other half by exons 2 through 5.</span></li>
 <li>Tissue specificity or molecular weight should be avoided, where necessary this may be included in the gene name.</li>
 <li>Some letters or combination of letters are used as prefixes or suffixes in a symbol to give a specific meaning and their use for other meanings should be avoided (<a href="#/#10._Characters_reserved_for_specific">Section 10</a>).</li>
</ul>

<h4>3. Gene names</h4>
<p>Gene names should be brief and specific and should convey the character or function of the gene, but should not attempt to describe everything known about it. The first letter of the symbol should be the same as that of the name in order to facilitate alphabetical listing and grouping. <span style="color: #ff0000;">Gene names are written using American spelling.&nbsp;</span>Tissue specificity and molecular weight designations should be avoided as they have only limited use as a description and may in time and across species prove inaccurate; however, they may be incorporated into the gene name if absolutely necessary. <span style="color: #ff0000;">Gene names should not include terms such as nephew, cousin, sister etc. to describe familial relationships with other genes</span>.&nbsp; The following gene name syntax should be used:</p>
<ul>
 <li>Names start with a lower case letter unless it is a person's name describing a disease/phenotype e.g. <em>AHDS</em> "Allan-Herndon-Dudley syndrome".</li>
 <li>Descriptive modifiers should follow the main part of the name, separated by commas e.g. <em>ACO1</em> "aconitase 1, soluble".</li>
 <li>Where a complete alternative name (or names) is being included as part of the name, this should be in parentheses e.g. <em>IDS</em> "iduronate 2-sulfatase (Hunter syndrome)".</li>
 <li>Names of other species <span style="color: #cc33cc;">must be placed</span> in parentheses at the end e.g. <em>LFNG&nbsp;</em> "lunatic fringe homolog <span style="color: #cc33cc;">(Drosophila)</span>".</li>
</ul>

<h4>4. Gene Families</h4>
<p>Hierarchical symbols for both structural and functional gene families should be used where possible. A stem (or root) symbol as a basis for a symbol series allows easy identification of other family members in both database searches and the literature. Gene family members should be designated by Arabic numerals placed immediately after the gene stem symbol, without any space between the letters and numbers used e.g. <em>GPR1</em>, <em>GPR2</em>, <em>GPR3</em> (three G protein-coupled receptor genes ). However, very occasionally, only if they exist historically, single-letter suffixes may be used to designate these different genes e.g. <em>LDHA</em>, <em>LDHB</em>, <em>LDHC</em> (three lactate dehydrogenase genes). Some gene families are very large and so may include a variety of number/letter combinations to indicate their phylogenetic relationships e.g. <em>CYP1A1</em>, <em>CYP21A2</em>, <em>CYP51A1</em> (three members of the cytochrome P450 superfamily).&nbsp; <span style="color: #ff0000;">When symbols are approved by the HGNC consecutively in a gene family the hierarchical order of symbols will not necessarily reflect the chronological order of peer-reviewed publications.&nbsp; Consecutive symbols approved by HGNC take precedence over those published, although this will be a matter for discussion with the relevant scientific community.</span></p>
<p><span style="color: #cc33cc;">Many genes receive approved symbols and names which are non-ideal when considered in the light of subsequent information.&nbsp; In the case of individual genes a change to the name (and subsequently the symbol)&nbsp; is only made if the original name is seriously misleading. However, groups of scientists working on particular gene families often co-ordinate a revised nomenclature when more information becomes available; such initiatives are welcomed. Groups planning to do this are strongly advised to liase with the HGNC in order to avoid possible problems. Previously approved symbols which have been withdrawn should not be re-used as this causes great confusion in information retrieval.</span></p>
<p><span style="text-decoration: underline;">Anonymous families</span><br>
When a series of genes can be shown to be related by sequence similarity but otherwise cannot be described by homology or function they can be assigned anonymous and temporary FAM# symbols. Membership in each family, indicated by the FAM number, will be assigned using the general criteria established by Mackenzie et al. (<a href="#/#Mackenzie">1997</a>) and Nelson et al. (<a href="#/#Nelson">1996</a>): that the gene products show greater than 40% amino acid identity. However, these criteria are not exclusive but merely a convenient starting point on which to base an appropriate symbol. The symbol will always include a letter designation for sub-family, with the final character indicating gene number e.g. <em>FAM7A1</em> "family with sequence similarity 7, member A1" etc. Once further information is available to assign a more descriptive name the whole gene family should be updated with new symbols; the FAM designations being withdrawn.</p>

<h4>5. Homologies with other species</h4>
<p>Homologous genes in different vertebrate species (orthologs) should where possible have the same gene nomenclature.</p>
<ul>
 <li>Human homologs of genes first identified in other species should not be designated by a symbol beginning with H or h for human.</li>
 <li>When a gene or series of genes has been defined in one species, and it is reasonable to expect that in the future a homologous gene will be identified in man, we recommend that the designated symbol be reserved for the human locus. We recommend that this should be done in other species for genes first identified in human.</li>
 <li>When necessary to distinguish the species of origin for homologous genes with the same gene symbol, the letter-based code for different species already established by <a href="http://www.expasy.ch/sprot/">SWISS-PROT</a> should be used. This can be found at URL &lt;<a href="http://www.expasy.ch/cgi-bin/speclist">http://www.expasy.ch/cgi-bin/speclist</a>&gt; and commonly used species are shown in <a href="#/#Table%202:%20Species%20Abbreviations">App 2: Table 2</a>.</li>
 <li>The agreement between human and mouse gene nomenclature for many homologous genes should be continued and extended to other vertebrate species where possible.</li>
 <li>Human homologs of genes in invertebrate, or prokaryote species may sometimes be represented by the symbol used in the other species, usually followed by an L to represent "like", and a number if there is (or is likely to be) more than one human homolog and <span style="color: #cc33cc;">the organism designated at the end of the gene name in parentheses</span> e.g. <em>BARHL1</em> "BarH-like 1 <span style="color: #cc33cc;">(Drosophila)</span>". The use of H to represent homolog is no longer recommended, and will be discontinued.</li>
</ul>

<h4>6. Genes identified from sequence information</h4>
<p><span style="text-decoration: underline;">Antisense</span><br>
<span style="color: #cc33cc;">A gene of unknown function, encoded at the same genomic locus (with overlapping exons) as another gene should have its own symbol.&nbsp; If the new gene regulates the first gene it may be assigned the symbol of the first gene with the suffix AS for antisense e.g. <em>IGF2AS</em> "insulin-like growth factor 2, antisense". The gene symbol should not be written backwards.</span></p>
<p><span style="text-decoration: underline;"><span style="color: #cc33cc;">Opposite Strand</span></span><br>
<span style="color: #cc33cc;">Genes of unknown function on the opposite strand, which have no proven regulatory function, should be assigned the suffix OS for "opposite strand".</span></p>
<p><span style="text-decoration: underline;">Untranslated <span style="color: #cc33cc;">Functional</span> RNAs</span><br>
These may be assigned symbols that are unique and relevant to the scientific community. However, the approved name should contain "untranslated RNA" e.g. <em>H19</em> "H19, imprinted maternally expressed untranslated RNA".</p>
<p><span style="text-decoration: underline;">Related (-like) sequences</span><br>
The designation of the suffix "L" for like has been used in the past for related sequences identified by cross-hybridisation studies. Where genes are identified by database searching and where no other functional information is available and there is some sequence similarity with a known gene they are designated with the symbol of the known gene followed by an "L" for like e.g. <em>ACY1L&nbsp;</em> "aminoacylase 1-like".&nbsp; <span style="color: #cc33cc;">Alternatively, if there are a number of similar genes they may be assigned numbers in a series e.g. BTNL1 "butyrophilin-like 1" to BTNL3.</span></p>
<p><span style="text-decoration: underline;">Genes <span style="color: #cc33cc;">of unknown function</span></span><br>
Genes predicted from EST clusters or from genomic sequence with EST evidence, but showing no structural or functional homology, are regarded as putative. These are designated by the chromosome of origin, the letters orf for open reading frame and a number in a series e.g. <em>C2orf1</em>, "chromosome 2 open reading frame 1". The use of the lower case letters "orf" is to prevent confusion between the first letter "o" and the numeral "0" (zero), which may be part of the chromosome number.</p>
<p><span style="text-decoration: underline;">Pseudogenes</span><br>
Pseudogenes are sequences that are generally untranscribed and untranslated and which have high homology to identified genes . However, it has recently been shown that in different organisms or tissues functional activation may occur. Therefore, the previous policy of assigning the gene symbol of the structural gene followed by "P" <span style="color: #ff0000;">and a number will only be approved on a case by case basis</span>. In future, pseudogenes will usually be assigned the next number in the relevant symbol series, suffixed by a "P" for pseudogene if requested e.g. <em>OR5B12P</em>"olfactory receptor, family 5, subfamily B, member 12 pseudogene". However, the designation pseudogene will remain in the gene name.</p>

<h4>7. Enzymes and proteins</h4>
<p>The rules described in the sections on gene names and symbols apply, but in addition the names of genes coding for enzymes should be based on those recommended by the Nomenclature Committee of the International Union of Biochemistry and Molecular Biology e.g. <em>FPGS</em> "folylpolyglutamate synthase". These can be found at URL &lt;<a href="http://ca.expasy.org/enzyme/">http://ca.expasy.org/enzyme/</a>&gt;. Names of genes encoding plasma proteins, hemoglobins, and specialised proteins are based on standard names and those recommended by their respective committees e.g. <em>HBA1</em> "hemoglobin, alpha 1".</p>

<h4>8. Clinical disorders</h4>
<p>The first gene symbol allocated to an inherited clinical phenotype (monogenic Mendelian inheritance) may be based on an acronym which has been established as a name for the disorder, whilst following the rules described previously e.g. <em>ACH</em> for "achondroplasia". It is usual for this symbol to change when the gene product or function is identified; however, if there is no additional information derived from the cloned gene, the disease symbol <span style="color: #cc33cc;">e.g. <em>ACH</em></span>will be maintained. If an approved gene symbol for the cloned gene based on product or function already exists this will take precedence over the symbol derived from the clinical disorder when the gene descriptions are merged. For example, in the case of achondroplasia the symbol <em>ACH</em> was withdrawn and <em>FGFR3</em> and the name "fibroblast growth factor receptor 3 (achondroplasia, thanatophoric dwarfism)" approved in its place. If the original symbol is to be maintained we do not recommend the sole use of invented names based upon the phenotype e.g. tuberin for <em>TSC2</em> "tuberous sclerosis 2".</p>

<p><span style="text-decoration: underline;">Complex/polygenic traits</span><br>
Genome searches may suggest a contributing locus in a complex trait, which may for convenience be given a gene symbol e.g. <em>IDDM3</em> "insulin-dependent diabetes mellitus 3", although a proportion of these will disappear in time. A symbol allocated to such a locus will not be re-used.</p>

<p><span style="text-decoration: underline;">Contiguous gene syndromes</span><br>
Syndromes clearly associated with multiple widely dispersed loci should not be given gene symbols. Syndromes associated with a regional deletion or duplication may be assigned the letters CR (for chromosome region), in place of S for syndrome. Examples include <em>ANCR</em>&nbsp; "Angelman syndrome chromosome region", <em>CECR</em> "cat eye syndrome chromosome region". However, as advances in database design have increased the possible ways of representing this type of information, we recommend that such symbols are classified as syndromic region symbols and not gene symbols. Candidate genes found within a chromosomal region may be assigned a symbol based on the syndromic region symbol with sequential numbering e.g. <em>CECR1</em> "cat eye syndrome chromosome region, candidate 1".</p>

<p><span style="text-decoration: underline;">Loss of heterozygosity</span><br>
A chromosomal region in which the existence of genes may be inferred by loss of heterozygosity can be designated by a symbol consisting of the letters LOH for loss of heterozygosity, the chromosome number, CR (for chromosomal region) and then a sequential number e.g. <em>LOH1CR1</em> "loss of heterozygosity, 1, chromosomal region 1".</p>

<h4 style="color: #cc33cc;">9. Genomic Rearrangements and Features</h4>
<p><span style="text-decoration: underline;">Genes only found within subsets of the population</span><br>
Symbols will be assigned to genes generated by recombination events. The symbols will be designated a number or letter in the series determined from the original gene symbol e.g. <em>KIR2DL5</em> gene is duplicated in some haplotypes, the original gene will be referred to as <em>KIR2DL5A</em>&nbsp; "killer cell immunoglobulin-like receptor, two domains, long cytoplasmic tail, 5A" and the duplication as <em>KIR2DL5B</em>&nbsp; "killer cell immunoglobulin-like receptor, two domains, long cytoplasmic tail, 5B". <span style="color: #cc33cc;">Information detailing position on the chromosome e.g. telomeric etc may be added to the gene name to aid understanding.&nbsp;</span> These types of symbols will be agreed on an individual basis.</p>
<p><span style="text-decoration: underline;">Gene recombination</span><br>
When there has been recombination between genes, generating a new locus, the gene symbol should remain short but reflect the two (or more) initial gene symbols. The name may be as descriptive as necessary e.g. <em>POMZP3</em> "POM (POM121 rat homolog) and ZP3 fusion".</p>
<p><span style="text-decoration: underline;"><span style="color: #cc33cc;">Functional</span> Repeat sequences</span><br>
Sequence data for these records must be obtained by HGNC prior to symbol approval. Endogenous retroviruses have the stem symbol ERV, followed by a letter representing type and the next consecutive number in the series e.g. <em>ERVK2</em> "endogenous retroviral sequence K(C4), 2". Transposable elements have the stem symbol TE, followed by a relevant character set e.g. MAR, and the next consecutive number in the series. Thus, a mariner-type transposable element could be <em>TEMAR1</em> "transposable element mariner-type, 1". LINEs (Long Interspersed Nuclear Elements) are currently assigned the next consecutive number in the LRE series e.g. <em>LRE1</em> "LINE retrotransposable element 1".</p>

<h4>10. Characters reserved for specific usage</h4>
<p>Letters, or combinations of letters are used as prefixes or suffices in a symbol to represent a specific meaning and so their use for other meanings should be avoided where possible (<a href="#/#Table%204:%20Characters%20reserved%20for%20specific">Table 1</a>). The following letter usage is not acceptable; H or h for human, G or g for gene. If the name of a gene contains a character or property for which there is a recognized abbreviation, the abbreviation should be used e.g. the single-letter abbreviation for amino acids used in aminoacyl residues (<a href="#/#Table%203:%20Single-letter%20amino%20acid%20symbols">App 2: Table 3</a>). Other characters are also used within the symbol to represent genomic or genetic information (<a href="#/#Table%204:%20Characters%20reserved%20for%20specific">Table 1</a>).</p>
<p><a name="Table 4: Characters reserved for specific"></a><span style="text-decoration: underline;"><span>Table 1: Characters reserved for specific usage</span></span></p>
<table style="width: 361px;" border="1" cellpadding="2">
 <tbody>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><strong><span>Character</span></strong></td>
  <td valign="top" style="width: 73%; height: 16px;"><strong><span>Meaning</span></strong></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>AS&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>antisense</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>AP&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>associated/accessory protein</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>BP&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>binding protein</span></td>
 </tr>
 <tr>
  <td><span style="color: #cc33cc;"><span>C</span></span></td>
  <td><span style="color: #cc33cc;"><span>catalytic</span></span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>CR</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>chromosome/critical region</span></td>
 </tr>
 <tr>
  <td><span style="color: #ff0000;"><span>C#orf#</span></span></td>
  <td><span style="color: #ff0000;"><span>chromosome # open reading frame #</span></span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>D or DC</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>domain containing</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span style="color: #ff0000;"><span>FAM</span></span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span style="color: #ff0000;"><span>family with sequence similarity</span></span></td>
 </tr>
 <tr>
  <td><span>N or NH&nbsp;</span></td>
  <td><span>inhibitor</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>IP&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>interacting protein</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>IT&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>intronic transcript&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>LG</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>ligand</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>L&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>like</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span style="color: #ff0000;"><span>LOH</span></span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span style="color: #ff0000;"><span>loss of heterozygosity</span></span></td>
 </tr>
 <tr>
  <td><span>MT <span style="color: #ff0000;">or M</span></span></td>
  <td><span>mitochondrial</span></td>
 </tr>
 <tr>
  <td><span style="color: #cc33cc;"><span>OS</span></span></td>
  <td><span style="color: #cc33cc;"><span>opposite strand</span></span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>OT&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>overlapping transcript</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>P&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>pseudogene</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>Q&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>quantitative trait</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>R&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>receptor</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>RG&nbsp;</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>regulator</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>@</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>gene cluster in chromosomal region</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 27%; height: 16px;"><span>#</span></td>
  <td valign="top" style="width: 73%; height: 16px;"><span>gene family</span></td>
 </tr>
 </tbody>
</table>

<h4>11. Symbol Status</h4>
<p>Each gene record in the Genew database has one of five states:</p>
<ul>
 <li>Pending: gene symbols in progress.</li>
 <li>Approved: official gene symbols that are publicly available.</li>
 <li>Reserved : official gene symbols that are not publicly available, these will be released after a maximum period of six months.</li>
 <li>Symbol Withdrawn: previous symbols for genes which now have different approved symbols.</li>
 <li>Entry Withdrawn: for symbols which refer to a gene that has since been shown not to exist.</li>
</ul>

<h4>Appendix 1: Gene symbol use in publications</h4>
<p>It is recommended that gene and allele symbols are underlined in manuscript and italicized in print. Italics need not be used in gene catalogs. To distinguish between mRNA, genomic DNA and cDNA the relevant prefix should be written in parentheses (mRNA)<em>RBP1</em>, (gDNA)<em>RBP1</em>, (cDNA)<em>RBP1</em>.</p>
<p><span style="text-decoration: underline;">DNA segments</span><br>
These symbols can be obtained from The Genome Database (<a href="http://gdbwww.gdb.org/gdb/">GDB</a>) and are assigned automatically to arbitrary DNA fragments and loci. Please email requests to <a href="mailto:%20help@gdb.org">help@gdb.org</a>. These symbols comprise five parts e.g. <em>DXS9879E</em>, described by the following guidelines<br>
Part 1: D for DNA<br>
Part 2: 0, 1, 2,...22, X, Y, XY for the chromosomal assignment, where XY is for segments homologous on the X and Y chromosomes, and 0 is for unknown chromosomal assignment.<br>
Part 3: S, Z or F indicating the complexity of the DNA segment detected by the probe; with S for a unique DNA segment, Z for repetitive DNA segments found at a single chromosome site and F for small undefined families of homologous sequences found on multiple chromosomes.<br>
Part 4: 1, 2, 3,..., a sequential number to give uniqueness to the above concatenated characters.<br>
Part 5: When the DNA segment is known to be an expressed sequence the suffix E can be added to indicate this.</p>
<p><span style="text-decoration: underline;">Alleles</span><br>
Allele terminology is the responsibility of the HUGO Mutation Database Initiative <span style="color: #cc33cc;">(now evolved into the Human Genome Variation Society)</span> &lt;<a href="http://ariel.ucs.unimelb.edu.au/%7Ecotton/mdi.htm">http://ariel.ucs.unimelb.edu.au/~cotton/mdi.htm</a>&gt;. However, alleles should still be limited to an optimum of three characters using only capital letters or Arabic numerals. The allele designation should be written on the same line as gene symbol separated by an asterisk e.g. <em>PGM1*1</em>, the allele is printed as *1. When only allele symbols are displayed an asterisk should precede them. Sequence variation nomenclature, in the form of mutations and polymorphisms, is described by <span style="color: #ff0000;">Antonarakis et al (<a href="#/#Antonarakis">1998</a>)</span> and den Dunnen and Antonarakis (<a href="#/#den_Dunnen">2001</a>).&nbsp; <span style="color: #ff0000;">HLA alleles are assigned by the WHO Nomenclature Committee for Factors of the HLA System (<a href="#/#Marsh">Marsh et al 2001</a>) via the IMGT/HLA database (<a href="#/#Robinson">Robinson et al. 2001</a>).&nbsp;</span><span style="color: #cc33cc;">Immunoglobulin and T cell receptor alleles are assigned by the IMGT Nomenclature Committee via the IMGT/LIGM database (</span><a href="#/#Lefranc">Lefranc 2001</a><span style="color: #cc33cc;">)".</span></p>
<p><span style="text-decoration: underline;">Splice variants</span><br>
The HGNC has no authority over protein nomenclature; however, we are frequently asked how to designate splice variants so we suggest the following:<br>
Proteins should be designated using the same symbol as the gene, printed in non-italicized letters. When referring to splice variants, the symbol can be followed by an <span style="color: #ff0000;">underscore</span> and the lower case letter "v" then a consecutive number to denote which variant is which e.g. <em>G6PD<span style="color: #ff0000;">_</span></em>v1.</p>
<p><span style="text-decoration: underline;">Species designations</span><br>
When necessary to distinguish the species of origin for homologous genes with the same gene symbol, the letter-based code for different species already established by <a href="http://www.expasy.ch/sprot/">SWISS-PROT</a> should be used. This can be found at URL &lt;<a href="http://www.expasy.ch/cgi-bin/speclist">http://www.expasy.ch/cgi-bin/speclist</a>&gt; and commonly used species are shown in <a href="#/#Table%202:%20Species%20Abbreviations">App 2: Table 2</a>. The code is for use in publications only and should not be incorporated as part of the gene symbol. The species designation is added as a prefix to the gene symbol in parentheses. For example HUMAN signifies Homo sapiens and MOUSE signifies Mus musculus e.g. human genes: (HUMAN)<em>ABCA1</em>; (HUMAN)<em>SLC13A2;</em> homologous mouse genes: (MOUSE)<em>Abca1</em>; (MOUSE)<em>Slc13a2</em>.</p>

<h4>Appendix 2: Tables</h4>
<p><a name="Table 1: Greek-to-Latin alphabet conversion"></a><span style="text-decoration: underline;"><span>App 2: Table 1: Greek-to-Latin alphabet conversion</span></span></p>
<table style="width: 293px;" border="1">
 <tbody>
 <tr>
  <td valign="top" style="width: 26%;"><strong><span>Greek Symbol</span></strong></td>
  <td valign="top" style="width: 32%;"><strong><span>Greek</span></strong></td>
  <td valign="center" style="width: 42%;"><strong><span>Latin upper&nbsp;</span></strong><br>
  <strong><span>case conversion&nbsp;</span></strong></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>a</span></td>
  <td valign="top" style="width: 32%;"><span>alpha&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>A&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>b</span></td>
  <td valign="top" style="width: 32%;"><span>beta&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>B&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>g</span></td>
  <td valign="top" style="width: 32%;"><span>gamma&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>G&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>d</span></td>
  <td valign="top" style="width: 32%;"><span>delta&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>D&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>e</span></td>
  <td valign="top" style="width: 32%;"><span>epsilon&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>E&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>z</span></td>
  <td valign="top" style="width: 32%;"><span>zeta&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>Z&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>h</span></td>
  <td valign="top" style="width: 32%;"><span>eta&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>H&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>q</span></td>
  <td valign="top" style="width: 32%;"><span>theta&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>Q&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>i</span></td>
  <td valign="top" style="width: 32%;"><span>iota&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>I&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>k</span></td>
  <td valign="top" style="width: 32%;"><span>kappa&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>K&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>l</span></td>
  <td valign="top" style="width: 32%;"><span>lambda&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>L&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>m</span></td>
  <td valign="top" style="width: 32%;"><span>mu&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>M&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>n</span></td>
  <td valign="top" style="width: 32%;"><span>nu&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>N&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>x</span></td>
  <td valign="top" style="width: 32%;"><span>xi&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>X&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>o</span></td>
  <td valign="top" style="width: 32%;"><span>omicron&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>O&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>p</span></td>
  <td valign="top" style="width: 32%;"><span>pi&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>P&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>r</span></td>
  <td valign="top" style="width: 32%;"><span>rho&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>R&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>s</span></td>
  <td valign="top" style="width: 32%;"><span>sigma&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>S&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>t</span></td>
  <td valign="top" style="width: 32%;"><span>tau&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>T&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>u</span></td>
  <td valign="top" style="width: 32%;"><span>upsilon&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>Y&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>f</span></td>
  <td valign="top" style="width: 32%;"><span>phi&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>F&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>c</span></td>
  <td valign="top" style="width: 32%;"><span>chi&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>C&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>y</span></td>
  <td valign="top" style="width: 32%;"><span>psi&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>U&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 26%;"><span>w</span></td>
  <td valign="top" style="width: 32%;"><span>omega&nbsp;</span></td>
  <td valign="center" style="width: 42%;"><span>W&nbsp;</span></td>
 </tr>
 </tbody>
</table>

<p><a name="Table 2: Species Abbreviations"></a><span>A<span style="text-decoration: underline;">pp 2: Table 2: Species Abbreviations</span> from URL: &lt;<a href="http://www.expasy.ch/cgi-bin/speclist">http://www.expasy.ch/cgi-bin/speclist</a>&gt;</span></p>
<table style="width: 417px;" border="1" cellpadding="2">
 <tbody>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><strong><span>Common name</span></strong></td>
  <td valign="top" style="width: 25%; height: 16px;"><strong><span>Abbreviation</span></strong></td>
  <td valign="top" style="width: 47%; height: 16px;"><strong><span>Species</span></strong></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>cat</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>FELSI</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Felis silvestris catus</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>chicken</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>CHICK</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Gallus gallus</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>chimp</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>PANTR</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Pan troglodytes</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>dog</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>CANFA</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Canis familiaris</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>fruit fly</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>DROME</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Drosophila melanogaster</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>human</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>HUMAN</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Homo sapiens&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>mouse</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>MOUSE</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Mus musculus</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>orangutan</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>PONPY</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Pongo pygmaeus</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>pig</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>PIG</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Sus scrofa</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>puffer fish</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>FUGRU</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Fugu rubripes</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>puffer fish</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>TETFL</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Tetraodon fluviatilis</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>rabbit</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>RABIT</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Oryctolagus cuniculus</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>rat</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>RAT</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Rattus norvegicus</span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>worm</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>CAEEL</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Caenorhabditis elegans</span></td>
 </tr>
 <tr>
  <td><span style="color: #cc33cc;"><span>yeast</span></span></td>
  <td><span style="color: #cc33cc;"><span>YEAST</span></span></td>
  <td><span style="color: #cc33cc;"><span>Saccharomyces cerevisiae</span></span></td>
 </tr>
 <tr>
  <td><span style="color: #cc33cc;"><span>yeast</span></span></td>
  <td><span style="color: #cc33cc;"><span>SCHPO</span></span></td>
  <td><span style="color: #cc33cc;"><span>Schizosaccharomyces pombe</span></span></td>
 </tr>
 <tr>
  <td valign="top" style="width: 28%; height: 16px;"><span>zebrafish</span></td>
  <td valign="top" style="width: 25%; height: 16px;"><span>BRARE</span></td>
  <td valign="top" style="width: 47%; height: 16px;"><span>Brachydanio rerio</span></td>
 </tr>
 </tbody>
</table>

<p><a name="Table 3: Single-letter amino acid symbols"></a><span style="text-decoration: underline;"><span>App 2: Table 3: Single-letter amino acid symbols</span></span></p>
<table style="width: 293px;" border="1">
 <tbody>
 <tr>
  <td valign="center" style="width: 39%;"><strong><span>Amino acid&nbsp;</span></strong></td>
  <td valign="center" style="width: 32%;"><strong><span>Three-letter&nbsp;</span></strong><br>
  <strong><span>symbol&nbsp;</span></strong></td>
  <td valign="center" style="width: 29%;"><strong><span>One-letter&nbsp;</span></strong><br>
  <strong><span>symbol&nbsp;</span></strong></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Alanine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Ala&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>A&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Arginine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Arg&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>R&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Asparagine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Asn&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>N&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Aspartic acid&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Asp&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>D&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Asn +Asp&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Asx&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>B&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Cysteine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Cys&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>C&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Glutamine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Gln&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>Q&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Glutamic acid&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Glu&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>E&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Gln + Glu&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Glx&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>Z&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Glycine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Gly&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>G&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Histidine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>His&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>H&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Isoleucine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Ile&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>I&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Leucine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Leu&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>L&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Lysine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Lys&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>K&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Methionine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Met&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>M&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Phenylalanine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Phe&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>F&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Proline&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Pro&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>P&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Serine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Ser&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>S&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Threonine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Thr&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>T&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Tryptophan&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Trp&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>W</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Tyrosine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Tyr&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>Y&nbsp;</span></td>
 </tr>
 <tr>
  <td valign="center" style="width: 39%;"><span>Valine&nbsp;</span></td>
  <td valign="center" style="width: 32%;"><span>Val&nbsp;</span></td>
  <td valign="center" style="width: 29%;"><span>V&nbsp;</span></td>
 </tr>
 </tbody>
</table>

<h4>References</h4>
<p><a name="Antonarakis" id="Antonarakis"></a><span style="color: #ff0000;">Antonarakis SE.&nbsp; Recommendations for a nomenclature system for human gene mutations. Nomenclature Working Group. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=9450896&amp;dopt=Abstract">Hum Mutat. 11(1):1-3. 1998</a></span></p>
<p><a name="den_Dunnen" id="den_Dunnen"></a>den Dunnen JT, Antonarakis SE. <span style="color: #cc66cc;">Mutation nomenclature extensions and suggestions to describe complex mutations: A discussion.</span> <span style="color: #ff0000;"><a href="http://www3.interscience.wiley.com/cgi-bin/abstract/68503056/START">Hum Mutat. 15(1):7-12. 2000</a></span></p>
<p><a name="Lander" id="Lander"></a>Lander ES, et al. The International Human Genome Sequencing Consortium. Initial sequencing and analysis of the human genome. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=11237011&amp;dopt=Abstract">Nature. 409(6822):860-921. 2001</a>.</p>
<p><a name="Lefranc" id="Lefranc"></a>Lefranc MP. IMGT, the international ImMunoGeneTics database. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=11125093&amp;dopt=Abstract">Nucleic Acids Res. 29: 207-209. 2001</a>.</p>
<p><a name="Mackenzie" id="Mackenzie"></a>Mackenzie PI, Owens IS, Burchell B, Bock KW, Bairoch A, Belanger A, Fournel-Gigleux S, Green M, Hum DW, Iyanagi T, Lancet D, Louisot P, Magdalou J, Chowdhury JR, Ritter JK, Schachter H, Tephly TR, Tipton KF, Nebert DW. The UDP glycosyltransferase gene superfamily: recommended nomenclature update based on evolutionary divergence. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=9295054&amp;dopt=Abstract">Pharmacogenetics. 7(4):255-69. 1997</a>.</p>
<p><a name="McAlpine" id="McAlpine"></a>McAlpine PJ. International system for human gene nomenclature. <a href="http://www4.ncbi.nlm.nih.gov/htbin-post/Entrez/query?uid=7660472&amp;form=6&amp;db=m&amp;Dopt=b">Trends in Genetics 39-42 1995</a>.</p>
<p><a name="Marsh" id="Marsh"></a><span style="color: #ff0000;">Marsh SGE, Bodmer JG, Albert ED, Bontrop RE, Bodmer WF, Dupont B, Erlich HA,&nbsp; Hansen JA,&nbsp; Mach B, Mayr WR,&nbsp; Parham P, Petersdorf EW,&nbsp; Sasazuki T, Schreuder GM,&nbsp; Strominger J,&nbsp; Svejgaard A, Terasaki PI. Nomenclature for factors of the HLA System, 2000. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=11285132&amp;dopt=Abstract">Tissue Antigens 57 236-283. 2001.</a></span></p>
<p><a name="Nelson" id="Nelson"></a>Nelson DR, Koymans L, Kamataki T, Stegeman JJ, Feyereisen R, Waxman DJ, Waterman MR, Gotoh O, Coon MJ, Estabrook RW, Gunsalus IC, Nebert DW. P450 superfamily: update on new sequences, gene mapping, accession numbers and nomenclature. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=8845856&amp;dopt=Abstract">Pharmacogenetics.6(1):1-42. 1996</a>.</p>
<p><a name="Robinson" id="Robinson"></a>Robinson J, Waller MJ, Parham P, Bodmer JG, and Marsh SGE. IMGT/HLA Database - a sequence database for the human major histocompatibility complex. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=11125094&amp;dopt=Abstract">Nucleic Acids Res. 29: 210-213, 11. 2001</a>.</p>
<p><a name="Shows_1987" id="Shows_1987"></a><span style="color: #ff0000;">Shows, T.B., McAlpine, P.J., Boucheix, C., Collins, F.S., Conneally, P.M., Frezal, J., Gershowitz, H., Goodfellow, P.N., Hall, J.G., Issitt, P., Jones, C.A., Knowles, B.B., Lewis, M., McKusick, V.A., Meisler, M., Morton, N.E., Rubinstein, P., Schanfield, M.S., Schmickel, R.D., Skolnick, M.H., Spence, M.A., Sutherland, G.R., Traver, M., Van Cong, N., and Willard, H.F.&nbsp; Guidelines for human gene nomenclature: An international system for human gene nomenclature (ISGN, 1987)</span>. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=3507270&amp;dopt=Abstract">Cytogenet Cell Genet. 1987;46(1-4):11-28. 1987.</a></p>
<p><a name="Shows_1979" id="Shows_1979"></a><span style="color: #ff0000;">Shows, T.B., Alper, C.A., Bootsma, D., Dorf, M., Douglas, T., Huisman, T., Kit, S., Klinger, H.P., Kozak, C., Lalley, P.A., Lindsley, D., McAlpine, P.J., McDougall, J.K., Meera Khan, P., Meisler, M., Morton, N.E., Opitz, J.M., Partridge, C.W., Payne, R., Roderick, T.H., Rubinstein, P., Ruddle, F.H., Shaw, M., Spranger, J.W., and Weiss, K. International System for Human Gene Nomenclature (1979)</span>. <a href="https://www.ncbi.nlm.nih.gov/htbin-post/Entrez/query?uid=295268&amp;form=6&amp;db=m&amp;Dopt=b">Cytogenet Cell Genet 25: 96-116, 1979</a>.</p>
<p><a name="Venter" id="Venter"></a>Venter et al. The sequence of the human genome. <a href="https://www.ncbi.nlm.nih.gov:80/entrez/query.fcgi?cmd=Retrieve&amp;db=PubMed&amp;list_uids=11181995&amp;dopt=Abstract">Science. 291(5507):1304-51. 2001</a>.</p>
<p><a name="White 1998"></a>White J, et al. Networking nomenclature. <a href="http://www4.ncbi.nlm.nih.gov/htbin-post/Entrez/query?uid=9500537&amp;form=6&amp;db=m&amp;Dopt=b">Nat Genet. 18(3): 209. 1998</a>.</p>
<p><a name="White_1997" id="White_1997"></a>White JA, et al. Guidelines for human gene nomenclature. HUGO Nomenclature Committee. <a href="http://www4.ncbi.nlm.nih.gov/htbin-post/Entrez/query?uid=9344684&amp;form=6&amp;db=m&amp;Dopt=b">Genomics. 1997 Oct 15; 45(2): 468-471. 1997</a>.</p>

<hr/>
<table border="0" cellspacing="0" cellpadding="5">
 <tbody>
 <tr>
  <td valign="center">Maintained by <a href="mailto:hgnc@genenames.org">hgnc@genenames.org</a></td>
 </tr>
 <tr>
  <td valign="center">
  <address>
   Last updated: 27 Nov&nbsp; 2001
  </address>
  </td>
  <td><a href="/">HGNC Homepage</a></td>
 </tr>
 </tbody>
</table>