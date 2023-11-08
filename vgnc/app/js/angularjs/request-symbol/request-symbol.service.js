export default class RequestSymbol {
  
  constructor($q, $httpParamSerializerJQLike, $http){
    'ngInject';

    this._$q = $q;
    this._$httpParamSerializerJQLike = $httpParamSerializerJQLike
    this._$http = $http;
  }

  submit(params){
    const url = 'https://formsubmit.co/ajax/b4b439ca8818831518d5df0a9ec7d49d';
    
    return this._$http({
      url: url,
      method: 'POST',
      dataType: 'json',
      data: params,
    }).then((res) => res.data).catch((err) => this._$q.reject(err));
  }

  species(params) {
    const url = '/cgi-bin/species-list';
    return this._$http({
      url: url,
      method: 'POST',
      data: this._$httpParamSerializerJQLike(params),
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
    }).then((res) => res).catch((err) => this._$q.reject(err));
  }
}