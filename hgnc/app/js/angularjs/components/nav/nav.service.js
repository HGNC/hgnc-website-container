export default class Nav {
  constructor($http, $q){
    'ngInject';

    this._$http = $http;
    this._$q = $q;
  }

  getHosts(){
    const url = '/cgi-bin/hosts';
    return this._$http.get(url)
      .then((response) => response.data)
      .catch((error) => this._$q.reject(error));
  }
}