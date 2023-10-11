---
layout:     newsletter
season:     summer
title:      HGNC Newsletter Summer 2017
date:       2017-08-28
mod_date:   Thursday, June 08, 2017
author:     Ruth Seal
editor:     Ruth Seal
published:  true
categories: newsletters
---
## New VGNC gene nomenclature for cow, dog and horse!

We are excited to announce that, in addition to chimpanzee gene nomenclature, the VGNC website is now populated with gene symbols for cow, dog and horse. The VGNC initially uses a software pipeline based on the HGNC Consensus Orthology Predictions ([HCOP][1]) tool to transfer human gene symbols and names automatically to genes in other species where the same orthologs are predicted by four different resources ([Ensembl][2], [NCBI Gene][3], [OMA][4] and [PANTHER][5]). As you might expect, chimp is still the winner in terms of number of gene symbols (14846) as this includes manually curated non-consensus orthologs we have approved over the past year, but the other three species are not too far behind: cow = 11965 symbols; dog = 11474 symbols; horse = 10552 symbols.

Nobody should ever be confused by which species they are looking at when using [vertebrate.genenames.org][6] as we have handy species graphics that both accompany our search results and are present at the top right of every Symbol Report. VGNC Symbol Reports display the nomenclature, the unique VGNC ID, details on the species, links to the equivalent gene report in Ensembl and NCBI Gene, and links to the human ortholog on [genenames.org][7]. Where available there are also links to orthologs of the gene in the other three VGNC species. For an example, please see the chimp [**_CDH7_**][8], cow [**_CDH7_**,][9] dog [**_CDH7_**][10] and horse [**_CDH7_**][11] Symbol Reports. Cow genes have an additional link to gene reports in the [Bovine Genome Database][12] where these are available.

The gene search facility on [vertebrate.genenames.org][13] works in the same way as the search on [genenames.org][14] but the most important difference is that the VGNC site allows filtering by species as part of the facets provided on the left-hand side of the search results. A good example search is for **_[ABCA4][15]_**. You can also browse the entire VGNC dataset using the gene data tab which provides links to Symbol Reports in the same format as the search results with the same species filters. We also provide [statistics and downloads][16] for the full dataset of each species. You simply select the species of interest from the dropdown box and you also have the option of filtering by chromosome. Data can be downloaded either as a text or JSON file. There is also one file that provides the complete VGNC dataset for all available VGNC species.

The next step for cow, dog, and horse nomenclature will be for curators to go through data manually where the HCOP orthology predictions were not entirely consistent, and for cases where there is not a one-to-one ortholog between human and the other species, as we have already been doing for chimp. This will take us some time! We also plan to add nomenclature for further vertebrate species using the automated VGNC software pipeline. Our criteria for choosing further species are the quality of the genome assembly and annotation, the perceived value as a research organism, and the level of support from the scientific community. Please contact us at vgnc@genenames.org with feedback on the gene nomenclature or the functionality of the VGNC website.

## Renaming of placeholder C#orf symbols

We still have over 350 human protein-coding genes named with a _C#orf$_ symbol, where # represents the chromosome on which the gene is located and $ is the next number in a numerical series. These symbols are assigned to genes where there is no identified function, family member, clear named ortholog, or predicted structural information for the gene product at the time of naming. Over time such information may become available which allows us to perform a rename. This renaming of placeholder C#orf symbols is important for two of our current major project aims: transfer of data across vertebrate species, as described above, and stabilisation of symbols to support work in the clinical community. Therefore C#orf renaming is one of our core priorities.

We have changed over 10% of C#orf symbols since May, a total of 37. One example is the gene previously known as _C4orf26_ which was highlighted to us as being clinically relevant on separate occasions by staff at the [TGMI][17] and [Genomics England][18] projects due to its association with Amelogenesis imperfecta, type IIA4; following consultation with researchers who have published work on the gene we have been able to rename this as **_[ODAPH][19]_** for 'odontogenesis associated phosphoprotein'. Other examples of renames based on publications include _C14orf159_ to **_[DGLUCY][20]_**, D-glutamate cyclase; _C19orf43_ to **_[TRIR][21]_**, 'telomerase RNA component interacting RNase'; _C14orf80_ to **_[TEDC1][22]_**, tubulin epsilon and delta complex 1 and _C16orf59_ to **_[TEDC2][23]_**, tubulin epsilon and delta complex 2. Examples of genes renamed based on newly identified family membership are _CXorf23_ which is now **_[BCLAF3][24]_** for 'BCLAF1 and THRAP3 family member 3' and _C17orf74_ which was renamed to [**_SPEM2_**][25] for 'SPEM family member 2'. If you have, or know of, any data that would help us to rename any C#orf symbols please email us at [hgnc@genenames.org][26].

## New Gene Family Resources

Our gene family set continues to grow month upon month. We have recently added quite a few examples of genes that encode subunits of complexes, including the [Epidermal differentiation complex][27] that is split into the [Cornified envelope precursor family][28], the [Small proline rich proteins][29], the [Late cornified envelope proteins][30], the [S100 calcium binding proteins][31] and the [S100 fused type protein family][32]. [Synaptophysins][33] and [Synaptogyrins][34] are new additions to the large [Tetraspan junctional complex superfamily][35] and we have added individual gene family pages for the [MSL histone acetyltransferase complex][36], [NSL histone acetyltransferase complex][37], [SMN complex][38] and [Pyruvate dehydrogenase complex][39].

## Gene Symbols in the News

The most heavily featured gene in the news recently is undoubtedly **_[MYBPC3][40]_** following [correction of human embryos that were heterozygous for a pathogenic mutation][41] of this gene using the CRISPR/Cas9 editing technique. In other news, the activity of the **_[HDAC2][42]_** enzyme has been linked to [silencing of genes involved in short term memory][43], giving hope that this enzyme could provide a therapeutic strategy for conditions such as Alzheimer disease. **_[MUC7][44]_** also made an appearance due to a study which suggested an unusual **_[MUC7][45]_** haplotype only found in sub-Saharan African populations [may have originated from ancient interbreeding with an archaic hominin][46].

## Meeting News

Paul and Beth attended the [36th International Society for Animal Genetics Conference (ISAG)][47] in Dublin, Ireland from July. Paul gave a talk and both presented a poster on the work of the VGNC.

Beth will be presenting a poster at the [Animal Genetics and Diseases][48] meeting (Hinxton, UK) 20-22 September 2017 about the VGNC.

Elspeth will be joining in the discussions with our collaborators at NC-IUPHAR in their Paris meeting from 13-15 October.

Paul will be promoting the use of HGNC IDs in a poster at [ASHG 2017][49] in Orlando, Florida this October.

[1]: /tools/hcop
[2]: http://www.ensembl.org/index.html
[3]: https://www.ncbi.nlm.nih.gov/gene/
[4]: http://omabrowser.org/oma/home/
[5]: http://www.pantherdb.org/
[6]: http://vertebrate.genenames.org
[7]: /
[8]: http://vertebrate.genenames.org/data/gene-symbol-report/#!/vgnc_id/VGNC:13248
[9]: http://vertebrate.genenames.org/data/gene-symbol-report/#!/vgnc_id/VGNC:27106
[10]: http://vertebrate.genenames.org/data/gene-symbol-report/#!/vgnc_id/VGNC:39034
[11]: http://vertebrate.genenames.org/data/gene-symbol-report/#!/vgnc_id/VGNC:16331
[12]: http://bovinegenome.org/
[13]: http://vertebrate.genenames.org/tools/search/#!/vgncGenes
[14]: http://www.genenames.org/
[15]: http://vertebrate.genenames.org/tools/search/#!/vgncGenes?query=ABCA4
[16]: http://vertebrate.genenames.org/download/statistics-and-files/
[17]: http://www.thetgmi.org/
[18]: https://www.genomicsengland.co.uk/
[19]: /data/gene-symbol-report/#!/hgnc_id/HGNC:26300
[20]: /data/gene-symbol-report/#!/hgnc_id/HGNC:20498
[21]: /data/gene-symbol-report/#!/hgnc_id/HGNC:28424
[22]: /data/gene-symbol-report/#!/hgnc_id/HGNC:20127
[23]: /data/gene-symbol-report/#!/hgnc_id/HGNC:25849
[24]: /tools/search/#!/all?query=BCLAF3
[25]: /data/gene-symbol-report/#!/hgnc_id/HGNC:27315
[26]: mailto:hgnc@genenames.org
[27]: /data/genefamily/#!/set/1354
[28]: /data/genefamily/#!/set/1352
[29]: /data/genefamily/#!/set/1353
[30]: /data/genefamily/#!/set/627
[31]: /data/genefamily/#!/set/459
[32]: /data/genefamily/#!/set/1350
[33]: /data/genefamily/#!/set/1476
[34]: /data/genefamily/#!/set/1475
[35]: /data/genefamily/#!/set/1471
[36]: /data/genefamily/#!/set/1481
[37]: /data/genefamily/#!/set/1482
[38]: /data/genefamily/#!/set/1500
[39]: /data/genefamily/#!/set/1547
[40]: /data/gene-symbol-report/#!/hgnc_id/HGNC:7551
[41]: https://www.theguardian.com/science/2017/aug/02/deadly-gene-mutations-removed-from-human-embryos-in-landmark-study
[42]: /data/gene-symbol-report/#!/hgnc_id/HGNC:4853
[43]: https://www.bostonglobe.com/metro/2017/08/08/could-mit-team-discovery-one-day-restore-memories-alzheimer-patients/UmEU6RJ24saa82DemKGCOJ/story.html
[44]: /data/gene-symbol-report/#!/hgnc_id/HGNC:7518
[45]: /data/gene-symbol-report/#!/hgnc_id/HGNC:7518
[46]: http://www.foxnews.com/science/2017/07/24/scientists-find-possible-clue-to-ancient-ghost-species-humans.html
[47]: http://www.isag.us/2017/
[48]: https://coursesandconferences.wellcomegenomecampus.org/events/item.aspx?e=635
[49]: http://www.ashg.org/2017meeting/