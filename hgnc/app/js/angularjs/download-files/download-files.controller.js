export default class DownloadFilesCtrl {
  constructor($scope, $window, DownloadFiles, $exceptionHandler) {
    'ngInject';
    this._DownloadFiles = DownloadFiles;
    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._untouched = true;
    this.chr = 'all';
    this.updateStats();
  }

  _setChrDependentAttributes(chr) {
    let cdChr = chr === 'mitochondria' ? 'mito' : chr;
    this.nonAltLociFile = `non_alt_loci_set_chr_${chr}`;
    this.nonAltLociCustD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&chr=${cdChr}&where=(gd_pub_chrom_map%20not%20like%20'%25patch%25'%20and%20gd_pub_chrom_map%20not%20like%20'%25alternate%20reference%20locus%25')`;
    this.altLociFile = `alternative_loci_chr_${chr}`;
    this.altLociCustD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&chr=${cdChr}&where=(gd_pub_chrom_map%20like%20'%25patch%25'%20or%20gd_pub_chrom_map%20like%20'%25alternate%20reference%20locus%25')`;
    if (/^\d+$|^[XY]{1}$/.test(chr)) {
      this.statTitle = `for chromosome ${chr}`;
    } else if (/^mitochondria$/.test(chr)) {
      this.statTitle = 'for the mitochondria';
    } else {
      this.statTitle = '';
      this.nonAltLociFile = 'non_alt_loci_set';
      this.nonAltLociCustD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=(gd_pub_chrom_map%20not%20like%20'%25patch%25'%20and%20gd_pub_chrom_map%20not%20like%20'%25alternate%20reference%20locus%25')`;
      this.altLociFile = 'alternative_loci_set';
      this.altLociCustD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=(gd_pub_chrom_map%20like%20'%25patch%25'%20or%20gd_pub_chrom_map%20like%20'%25alternate%20reference%20locus%25')`;
    }
  }

  _setReferenceStats(chr) {
    this._DownloadFiles
      .getReferenceStats(chr)
      .then(data => {
        this.referenceStats = data;
        if (!this.referenceStats || !this.referenceStats.total) {
          throw new Error('No results found!');
        }

        for (let i = 0; i < this.referenceStats.groups.length; i++) {
          const groupFile = this.referenceStats.groups[i].group.replace(
            / /g,
            '_'
          );
          let cdChr = chr === 'mitochondria' ? 'mito' : chr;
          if (chr === 'all') {
            this.referenceStats.groups[i].file = groupFile;
            this.referenceStats.groups[
              i
            ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=(gd_pub_chrom_map%20not%20like%20'%25patch%25'%20and%20gd_pub_chrom_map%20not%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_group%20%3D%20'${
              this.referenceStats.groups[i].group
            }'`;
          } else {
            this.referenceStats.groups[i].file = `${groupFile}_chr_${chr}`;
            this.referenceStats.groups[
              i
            ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&chr=${cdChr}&where=(gd_pub_chrom_map%20not%20like%20'%25patch%25'%20and%20gd_pub_chrom_map%20not%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_group%20%3D%20'${
              this.referenceStats.groups[i].group
            }'`;
          }
          for (let j = 0; j < this.referenceStats.groups[i].types.length; j++) {
            const typeFile = this.referenceStats.groups[i].types[
              j
            ].type.replace(/,? /g, '_');
            if (chr === 'all') {
              this.referenceStats.groups[i].types[j].file = typeFile;
              this.referenceStats.groups[i].types[
                j
              ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=(gd_pub_chrom_map%20not%20like%20'%25patch%25'%20and%20gd_pub_chrom_map%20not%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_type%20%3D%20'${
                this.referenceStats.groups[i].types[j].type
              }'`;
            } else {
              this.referenceStats.groups[i].types[
                j
              ].file = `${typeFile}_chr_${chr}`;
              this.referenceStats.groups[i].types[
                j
              ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&chr=${cdChr}&where=(gd_pub_chrom_map%20not%20like%20'%25patch%25'%20and%20gd_pub_chrom_map%20not%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_type%20%3D%20'${
                this.referenceStats.groups[i].types[j].type
              }'`;
            }
          }
        }
      })
      .catch(error => {
        throw error;
      });
  }

  _setAltLociStats(chr) {
    this._DownloadFiles
      .getAltLociStats(chr)
      .then(data => {
        this.altLociStats = data;
        if (!this.altLociStats || this.altLociStats.total === 0) {
          throw new Error('No results found!');
        }
        for (let i = 0; i < this.altLociStats.groups.length; i++) {
          const groupFile = this.altLociStats.groups[i].group.replace(
            / /g,
            '_'
          );
          let cdChr = chr === 'mitochondria' ? 'mito' : chr;
          if (chr === 'all') {
            this.altLociStats.groups[i].file = `${groupFile}_alt_loci`;
            this.altLociStats.groups[
              i
            ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=(gd_pub_chrom_map%20like%20'%25patch%25'%20or%20gd_pub_chrom_map%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_group%20%3D%20'${
              this.altLociStats.groups[i].group
            }'`;
          } else {
            this.altLociStats.groups[
              i
            ].file = `${groupFile}_alt_loci_chr_${chr}`;
            this.altLociStats.groups[
              i
            ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&chr=${cdChr}&where=(gd_pub_chrom_map%20like%20'%25patch%25'%20or%20gd_pub_chrom_map%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_group%20%3D%20'${
              this.altLociStats.groups[i].group
            }'`;
          }
          for (let j = 0; j < this.altLociStats.groups[i].types.length; j++) {
            const typeFile = this.altLociStats.groups[i].types[j].type.replace(
              /,? /g,
              '_'
            );
            if (chr === 'all') {
              this.altLociStats.groups[i].types[
                j
              ].file = `${typeFile}_alt_loci`;
              this.altLociStats.groups[i].types[
                j
              ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&where=(gd_pub_chrom_map%20like%20'%25patch%25'%20or%20gd_pub_chrom_map%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_type%20%3D%20'${
                this.altLociStats.groups[i].types[j].type
              }'`;
            } else {
              this.altLociStats.groups[i].types[
                j
              ].file = `${typeFile}_alt_loci_chr_${chr}`;
              this.altLociStats.groups[i].types[
                j
              ].custD = `/download/custom/#!/?status=Approved&hgnc_dbtag=on&order_by=gd_app_sym_sort&format=text&chr=${cdChr}&where=(gd_pub_chrom_map%20like%20'%25patch%25'%20or%20gd_pub_chrom_map%20like%20'%25alternate%20reference%20locus%25')%0Aand%20gd_locus_type%20%3D%20'${
                this.altLociStats.groups[i].types[j].type
              }'`;
            }
          }
        }
      })
      .catch(error => {
        throw error;
      });
  }

  updateStats() {
    this._untouched = false;
    this._setChrDependentAttributes(this.chr);
    this._setReferenceStats(this.chr);
    this._setAltLociStats(this.chr);
  }
}
