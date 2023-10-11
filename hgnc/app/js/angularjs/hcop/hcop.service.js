export default class HCOP {
  constructor($http, $q){
    'ngInject';

    this._$http = $http;
    this._$q = $q;

  }

  getResult(params){
    
    const baseUrl = '/cgi-bin/orthologs/hcop';
    let query = params.query;
    query = query.replace(/[\*]/g, '%');
    query = query.replace(/[%]/g, (m) => {
      return (m === '"' || m === '\\') ? ' ' : '%' + m.charCodeAt(0).toString(16);
    });

    const urlParams = [
      `q_type=${params.qType}`,
      `q=${query}`,
      `q_tax_id=${params.qTaxID}`
    ];
    for (let i = 0; i < params.tTaxIDs.length; i++) {
      urlParams.push(`t_tax_id=${params.tTaxIDs[i]}`);
    }
    const url = `${baseUrl}?${urlParams.join('&')}`;
    return this._$http.get(url)
                .then((response) => {
                  if(response.status === 204){  
                    response.data = `<span><strong>Not found</strong>: ${query}</span>`;
                    return this._$q.reject(response);
                  }
                  return response.data;
                })
                .catch((error) => this._$q.reject(error));

  }

  getMatchingSymbols(params){
    var baseUrl = '/cgi-bin/orthologs/hcop-symbols';
    var query = params.query;
    query = query.replace(/[\*]/g, '%');
    query = query.replace(/[%]/g, function(m){
      return (m === '"' || m === '\\') ? ' ' : '%' + m.charCodeAt(0).toString(16);
    });
    var suffix = 'a';
    if(params.qTaxID !== 9606){
      suffix = 'b';
    }
    var urlParams = [
      'q='+query,
      'suffix='+suffix,
      'taxID='+params.qTaxID
    ];
    var url = baseUrl + '?' + urlParams.join('&');
    return this._$http.get(url)
                .then((response) => {
                  if(response.status === 204){
                    response.data = `<span><strong>Not found</strong>: ${query}</span>`;
                    return this._$q.reject(response);
                  }
                  return response.data;
                })
                .catch((error) => this._$q.reject(error));
  }
  
  getMatchingNames(params){
    var baseUrl = '/cgi-bin/orthologs/hcop-names';
    var query = params.query;
    query = query.replace(/[\*]/g, '%');
    query = query.replace(/[%]/g, function(m){
      return (m === '"' || m === '\\') ? ' ' : '%' + m.charCodeAt(0).toString(16);
    });
    var suffix = 'a';
    if(params.qTaxID !== 9606){
      suffix = 'b';
    }
    var urlParams = [
      'q='+query,
      'suffix='+suffix,
      'taxID='+params.qTaxID
    ];
    var url = baseUrl + '?' + urlParams.join('&');
    return this._$http.get(url)
                .then((response) => {
                  if(response.status === 204){
                    response.data = `<span><strong>Not found</strong>: ${query}</span>`;
                    return this._$q.reject(response);
                  }
                  return response.data;
                })
                .catch((error) => this._$q.reject(error));
  }
} 