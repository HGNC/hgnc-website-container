import DownloadCtrl from './download.controller';

const Download = {
  templateUrl: 'search/download/download.html',
  bindings: {
    filters: '<',
    query: '<',
    numResults: '<'
  },
  controller: DownloadCtrl
};

export default Download;