class BulkDownloadCtrl {
  constructor($window){
    'ngInject';

    this._$window = $window;
    this.bulkOrth = 'chimpanzee';
    this.bulkOrthCols = 'six';
    this.bulkAllCols = 'seven';
  }

  downloadComparisons(){
    const file = [
      'human_',
      this.bulkOrth,
      '_hcop_',
      this.bulkOrthCols,
      '_column.txt.gz'
    ].join('');
    this._$window.location.href = `//ftp.ebi.ac.uk/pub/databases/genenames/hcop/${file}`;
  }

  downloadAll(){
    const file = [
      'human_all_hcop_',
      this.bulkAllCols,
      '_column.txt.gz'
    ].join('');
    this._$window.location.href = `//ftp.ebi.ac.uk/pub/databases/genenames/hcop/${file}`;
  }
}

const BulkDownload = {
  templateUrl: 'hcop/bulk-download/bulk-download.html',
  controller: BulkDownloadCtrl,
  controllerAs: 'ctrl'
};
export default BulkDownload;