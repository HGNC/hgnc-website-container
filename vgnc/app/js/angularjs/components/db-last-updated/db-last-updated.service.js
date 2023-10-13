export default class DBLastUpdated {
  constructor($http, $q){
    'ngInject';

    this._$http = $http;
    this._$q = $q;
  }

  getDate(){
    const url = '/cgi-bin/statistics/db-last-updated';
    return this._$http.get(url)
      .then((response) => {
        return new Date(response.data.date);
      })
      .catch((error) => this._$q.reject(error));
  }
}

