export default class SpeciesList {
  
  constructor($q, $http){
    "ngInject";

    this._$q = $q;
    this._$http = $http;
  }

  setSpecies() {
    const url = "/cgi-bin/statistics/species-gene-count";
    return this._$http({
      url: url,
      method: "GET",
      headers : {
       "Content-Type": "application/x-www-form-urlencoded"
      },
    }).then((res) => res ).catch((err) => this._$q.reject(err)); 
  }
}