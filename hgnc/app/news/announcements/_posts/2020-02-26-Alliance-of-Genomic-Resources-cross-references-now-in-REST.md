---
layout: post
title: "Alliance of Genomic Resources cross references now in REST"
date: 2020-02-26
---

We have now added cross references to the human gene pages for the Alliance of Genome Resources via our REST API. See our REST help page for more information. See our [REST help page](https://www.genenames.org/help/rest) for more information.

### How to use the cross reference to link to AGR?

The Alliance of Genomic Resources uses our HGNC ID as a unique identifier for the Human gene pages found within the resource. When "fetching" a gene symbol report using our REST service you may now see a field within the XML or JSON labelled "agr" with a value being an HGNC ID (see our [REST help page](https://www.genenames.org/help/rest)). Use this ID within the URL template below:

    https://www.alliancegenome.org/gene/<HGNC ID>

### Future additions

<img class="announcement" src="/img/screenshot/symbol-report/AGR-in-Symbol-Report-2020-02-26.png" alt="AGR link within Symbol Report" title="AGR link within Symbol Report">

In a couple of days (Friday 28th Feb 2020) we shall be adding the Alliance of Genomic Resources links to our gene symbol reports and adding the cross reference ID to our [Custom downloads](https://www.genenames.org/download/custom) tool and the download files found on our [Statistic and downloads](https://www.genenames.org/download/statistics-and-files) pages. Soon after we will also add the AGR cross reference IDs to our [BioMart](https://biomart.genenames.org/) server.
