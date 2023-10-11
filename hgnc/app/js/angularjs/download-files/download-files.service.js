export default class DownloadFiles{
  constructor($q, $http){
    'ngInject';

    this._$q = $q;
    this._$http = $http; 

  }

  getTotalStats(){
    const url = '/cgi-bin/statistics/symbol-reports-by-chromosome';
    return this._$http.get(url)
      .then((response) => response.data)
      .catch((error) => this._$q.reject(error));
  }

  getAltLociStats(chr){
    const url = `/cgi-bin/statistics/symbol-reports-by-chromosome?ref-type=alt&chr=${chr}`;
    return this._$http.get(url)
      .then((response) => response.data)
      .catch((error) => this._$q.reject(error));
  }

  getReferenceStats(chr){
    var url = `/cgi-bin/statistics/symbol-reports-by-chromosome?ref-type=reference&chr=${chr}`;
    return this._$http.get(url)
      .then((response) => response.data)
      .catch((error) => this._$q.reject(error));
  }
}