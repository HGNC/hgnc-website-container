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
        const dateTime = response.data.date.split(' ');
        const date = dateTime[0].split('/');
        return new Date(`20${date[2]}-${date[1]}-${date[0]}T${dateTime[1]}Z`);
      })
      .catch((error) => this._$q.reject(error));
  }
}

