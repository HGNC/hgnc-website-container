export default class SymbolChecker {
  
  constructor($q, $httpParamSerializerJQLike, $http){
    'ngInject';

    this._$q = $q;
    this._$httpParamSerializerJQLike = $httpParamSerializerJQLike;
    this._$http = $http;
  }

  submit(params){
    const url = '/cgi-bin/tools/symbol-check';
    
    return this._$http({
      url: url,
      method: 'POST',
      data: this._$httpParamSerializerJQLike(params),
      headers : {
       'Content-Type': 'application/x-www-form-urlencoded'
      },
    }).then((response) => response).catch((error) => $q.reject(error));
  }
}