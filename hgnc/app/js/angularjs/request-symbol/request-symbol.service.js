export default class RequestSymbol {
  
  constructor($q, $http){
    'ngInject';

    this._$q = $q;
    this._$http = $http;
  }

  submit(params){
    const url = 'https://formsubmit.co/ajax/hgnc@genenames.org';
    
    return this._$http({
      url: url,
      method: 'POST',
      dataType: 'json',
      data: params,
    }).then((res) => res.data).catch((err) => this._$q.reject(err));
  }
}