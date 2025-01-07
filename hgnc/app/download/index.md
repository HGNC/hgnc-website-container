---
layout:     default
no_toc:     false
title:      HGNC download files overview
date:       2024-10-04
mod_date:   Friday, Oct 04, 2024
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

The HGNC host all of their data files on our Google Cloud Storage Bucket. The data files are available in both tab separated and JSON formats.

## Statistics & download files

The files found in the [Statistics & download files](/download/statistics-and-files/) page are updated on each Tuesday and Friday. The page itself displays the current counts of each locus types and locus groups as well as the total number of approved gene symbols. Each category has a JSON and TSV file associated containing the current data found in our database. The page also contains links to download the complete HGNC dataset in both tab separated and JSON formats.

The root path changes from the old FTP server to the new Google Cloud Storage Bucket are:

| File Type             | Path                                                                                            |
|-----------------------|-------------------------------------------------------------------------------------------------|
| Complete set old TSV  | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/tsv/hgnc_complete_set.txt                     |
| Complete set new TSV  | &nbsp; storage.googleapis.com/public-download-files/hgnc/tsv/tsv/hgnc_complete_set.txt          |
|                       |                                                                                                 |
| Withdrawn old TSV     | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/tsv/withdrawn.txt                             |
| Withdrawn new TSV     | &nbsp; storage.googleapis.com/public-download-files/hgnc/tsv/tsv/withdrawn.txt                  |
|                       |                                                                                                 |
| Old locus group TSV   | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/tsv/locus_groups/&lt;GROUP&gt;.txt            |
| New locus group TSV   | &nbsp; storage.googleapis.com/public-download-files/hgnc/tsv/tsv/locus_groups/&lt;GROUP&gt;.txt |
|                       |                                                                                                 |
| Old locus type TSV    | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/tsv/locus_types/&lt;TYPE&gt;.txt              |
| New locus type TSV    | &nbsp; storage.googleapis.com/public-download-files/hgnc/tsv/tsv/locus_types/&lt;TYPE&gt;.txt   |
|                       |                                                                                                 |
| Complete set old JSON | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/json/hgnc_complete_set.json                     |
| Complete set new JSON | &nbsp; storage.googleapis.com/public-download-files/hgnc/json/json/hgnc_complete_set.json          |
|                       |                                                                                                 |
| Withdrawn old JSON    | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/json/withdrawn.json                             |
| Withdrawn new JSON    | &nbsp; storage.googleapis.com/public-download-files/hgnc/json/json/withdrawn.json                  |
|                       |                                                                                                 |
| Old locus group JSON  | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/json/locus_groups/&lt;GROUP&gt;.json            |
| New locus group JSON  | &nbsp; storage.googleapis.com/public-download-files/hgnc/json/json/locus_groups/&lt;GROUP&gt;.json |
|                       |                                                                                                 |
| Old locus type JSON   | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/json/locus_types/&lt;TYPE&gt;.json              |
| New locus type JSON   | &nbsp; storage.googleapis.com/public-download-files/hgnc/json/json/locus_types/&lt;TYPE&gt;.json   |

## Gene group data files

Like the statistics & download files, the gene group data files are updated on each Tuesday and Friday. The files for the gene groups are database table dumps in a CSV format. For more information about these files, please see the [Gene group DB table files](/download/gene-groups/).

## Archived data files
The archive data files are updated on the first week of the month on a Tuesday or Friday, which ever comes first. If a monthly file is over 365 days old, the file will be deleted for us to save disk space however, the quarterly files are not deleted currently so for snapshots older than 365 days please use the quarterly files.

For more information about our archived data files, please see the [HGNC data archive help](/download/archive/).

The root path changes from the old FTP server to the new Google Cloud Storage Bucket are:

| File Type          | Path                                                                                                 |
|--------------------|------------------------------------------------------------------------------------------------------|
| Old monthly TSV    | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/archive/monthly/tsv/&lt;FILE&gt;                   |
| New monthly TSV    | &nbsp; storage.googleapis.com/public-download-files/hgnc/archive/archive/monthly/tsv/&lt;FILE&gt;    |
|                    |                                                                                                      |
| Old quarterly TSV  | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/archive/quarterly/tsv/&lt;FILE&gt;                 |
| New quarterly TSV  | &nbsp; storage.googleapis.com/public-download-files/hgnc/archive/archive/quarterly/tsv/&lt;FILE&gt;  |
|                    |                                                                                                      |
| Old monthly JSON   | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/archive/monthly/json/&lt;FILE&gt;                  |
| New monthly JSON   | &nbsp; storage.googleapis.com/public-download-files/hgnc/archive/archive/monthly/json/&lt;FILE&gt;   |
|                    |                                                                                                      |
| Old quarterly JSON | &nbsp; ftp.ebi.ac.uk/pub/databases/genenames/hgnc/archive/quarterly/json/&lt;FILE&gt;                |
| New quarterly JSON | &nbsp; storage.googleapis.com/public-download-files/hgnc/archive/archive/quarterly/json/&lt;FILE&gt; |

## Other download methods

* [Custom Downloads](/download/custom)
* [BioMart](https://biomart.genenames.org/)
* [REST API](/help/rest)