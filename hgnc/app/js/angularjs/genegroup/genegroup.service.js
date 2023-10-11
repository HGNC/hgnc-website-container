export default class Genegroup {
  constructor($http, $q){
    'ngInject';
    
    this._$http = $http;
    this._$q = $q;
  }

  getGroup(id){
    const baseurl = '/cgi-bin/genegroup/group';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));  
  }

  getConnections(id){
    const baseurl = '/cgi-bin/genegroup/connections';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }

  getGroupIndex(){
    const url = '/cgi-bin/genegroup/index';
    return this._$http.get(url);
  }

  getLocusTypeStats(id){
    const baseurl = '/cgi-bin/genegroup/locus-type-stats';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
  
  getRecursiveLocusTypeStats(id){
    const baseurl = '/cgi-bin/genegroup/locus-type-stats';
    const url = baseurl + '?id=' + id + '&recursive=true';
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
  
  getGenesRecursively(id){
    const baseurl = '/cgi-bin/genegroup/all-genes-under-hierarchy';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
}