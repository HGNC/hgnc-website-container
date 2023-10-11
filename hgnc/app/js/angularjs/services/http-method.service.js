export default class HTTPMethods {
  constructor($http, $q){
    'ngInject';

    this._$http = $http;
    this._$q = $q;
  }

  get(src, contentType){
    if(contentType){
      return this._$http.get(src, {headers: { 'Accept': contentType }})
        .then((response) => {
          return response;
        })
        .catch(e => this._$q.reject(e));
    }
    return this._$http.get(src)
      .then((response) => {
        return response;
      })
      .catch(e => this._$q.reject(e));
  }
}