export default class SymbolReport {
  constructor($location, $q, $http) {
    'ngInject';

    this._$location = $location;
    this._$q = $q;
    this._$http = $http;
  }

  getReport(param) {
    if(param.match(/^(?:HGNC:\d+)|^(?:\d+)$/i)){
      param = `id=${param}`;
    } else {
      param = `symbol=${param}`;
    }
    const url = `/cgi-bin/gene/symbol-report?${param}`;
    return this._$http.get(url)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        console.error("service error", error);
        return this._$q.reject(error);
      });
  }

  getParam() {
    const params = this._$location.path().split('/');
    let ajaxParam;
    if (params[1] === 'hgnc_id') {
      // ajaxParam = `id=${params[2]}`;
      ajaxParam = params[2];
    } else if (params[1] === 'symbol') {
      // ajaxParam = `symbol=${params[2]}`;
      ajaxParam = params[2];
    } else {
      throw new Error('No HGNC ID or symbol was provided in the URL!');
    }
    return ajaxParam;
  }

  getHCOP(hgncID) {
    hgncID = hgncID.replace('HGNC:', '');
    const url = `/cgi-bin/orthologs/hcop?q_type=hgnc&q=${hgncID}&q_tax_id=9606&t_tax_id=all`;
    return this._$http.get(url)
      .then((response) => response.data)
      .catch((error) => this._$q.reject(error));
  }
}
