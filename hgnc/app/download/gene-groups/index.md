---
layout:     default
no_toc:     false
title:      Gene group DB table files
date:       2024-10-03
mod_date:   Thursday, Oct 03, 2024
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

The files within this directory contain data found in the gene group
associated tables within our database and are in a comma separated value
format. Each value is quoted within double quotes and all have a header line
denoting the column titles.

## File/tables descriptions

<dl>
    <dt>family</dt>
    <dd>
        Contains the following columns:
        <ul>
            <li><strong>id</strong>: gene group primary key.</li>
            <li><strong>abbreviation</strong>: abbreviated name of the group; usually a common root symbol of the genes within</li>
            <li><strong>name</strong>: group name</li>
            <li><strong>external_note</strong>: HGNC note about the group</li>
            <li><strong>pubmed_ids</strong>: Associated pubmed IDs</li>
            <li><strong>desc_comment</strong>: Description of the group</li>
            <li><strong>desc_label</strong>: Label for the description</li>
            <li><strong>desc_source</strong>: Where the description came from</li>
            <li><strong>desc_go</strong>: The GO term connected to the description</li>
            <li><strong>typical_gene</strong>: Typical member gene of the group</li>
        </ul>
    </dd>
    <dt>hierarchy</dt>
    <dd>
        Relationships between groups, step by step.
        Contains the following columns:
        <ul>
            <li><strong>parent_fam_id</strong>: The group ID of the group above the child (sub) group. Foreign key for family.id</li>
            <li><strong>child_fam_id</strong>: The group ID of the group below the parent (super) group. Foreign key for family.id</li>
        </ul>
    </dd>
    <dt>hierarchy_closure</dt>
    <dd>
        Relationships between groups showing the full hierarchical ascyclic graph from a group down and the distance from the super group.
        <ul>
            <li><strong>parent_fam_id</strong>: </li>
            <li><strong>child_fam_id</strong>: The group ID of the group below the super group. Foreign key for family.id</li>
            <li><strong>distance</strong>: How far the child/sub group is from the super group</li>
        </ul>
    </dd>
    <dt>external_resource</dt>
    <dd>
        External resources linked to the gene group.
        Contains the following columns:
        <ul>
            <li><strong>id</strong>: The primary ID for the external resource</li>
            <li><strong>name</strong>: Name of the resource</li>
            <li><strong>url</strong>: The URL of the resource</li>
            <li><strong>description</strong>: A description of the resource</li>
            <li><strong>approved</strong>: Resource uses approved gene symbols and or IDs</li>
        </ul>
    </dd>
    <dt>family_has_external_resource</dt>
    <dd>
        A linking many to many table to join the family table to external resource table.
        Contains the following columns:
        <ul>
            <li><strong>family_id</strong>: Foreign key for the family table</li>
            <li><strong>ext_id:</strong>: Foreign key for the external_resource table</li>
        </ul>
    </dd>
    <dt>gene_has_family</dt>
    <dd>
        A linking many to many table to join the family table to HGNC gene data.
        Contains the following columns:
        <ul>
            <li><strong>hgnc_id</strong>: The HGNC ID for the gene. Foreign key to link to gene tables etc.</li>
            <li><strong>family_id</strong>: The group ID. Foreign key for the family table.</li>
        </ul>
    </dd>
</dl>

## CSV group download files

<bucket-list data-bucket-name="'public-download-files'" data-prefix="'hgnc/csv/csv/genefamily_db_tables'"></bucket-list>