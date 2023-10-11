export default class Feedback {
  
  constructor($q, $httpParamSerializerJQLike, $http, $exceptionHandler){
    'ngInject';

    this._$q = $q;
    this._$httpParamSerializerJQLike = $httpParamSerializerJQLike
    this._$http = $http;
    this._$exceptionHandler = $exceptionHandler;
  }

  submit(params){
    const url = '/cgi-bin/contact/feedback';
    
    return this._$http({
      url: url,
      method: 'POST',
      data: this._$httpParamSerializerJQLike(params),
      headers : {
       'Content-Type': 'application/x-www-form-urlencoded'
      },
    }).then((res) => res.data).catch((err) => this._$q.reject(err));
  }
}