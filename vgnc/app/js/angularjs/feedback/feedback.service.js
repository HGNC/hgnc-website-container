export default class Feedback {
  
  constructor($q, $httpParamSerializerJQLike, $http, $exceptionHandler){
    'ngInject';

    this._$q = $q;
    this._$httpParamSerializerJQLike = $httpParamSerializerJQLike
    this._$http = $http;
    this._$exceptionHandler = $exceptionHandler;
  }

  submit(params){
    const url = 'https://submit-form.com/5hwQtDs9k';
    
    return this._$http({
      url: url,
      method: 'POST',
      dataType: 'json',
      data: params,
    }).then((res) => res.data).catch((err) => this._$q.reject(err));
  }
}