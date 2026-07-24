export default class DownloadFiles{
  constructor($q, $http){
    'ngInject';

    this._$q = $q;
    this._$http = $http;

  }

  getSpeciesList(){
    const url = '/cgi-bin/species-list';
    return this._$http.get(url)
      .then((res) => res)
      .catch((err) => this._$q.reject(err));
  }

  // getSpeciesChrs(species){
  //   var url = `/cgi-bin/species-chromosome-list?species=${species}`;
  //   return this._$http.get(url)
  //     .then((response) => response)
  //     .catch((error) => this._$q.reject(error));
  // }

  getReferenceStats(species){
    var url = `/cgi-bin/statistics/symbol-reports-by-chromosome?species=${species}&chr=All`;
    return this._$http.get(url)
      .then((response) => response.data)
      .catch((error) => this._$q.reject(error));
  }
}
