// R13 site-half remediation (spec genegroup-cgi-encode-remediation.md,
// D1/D2 — the class registered as the F11 gate P3 item 6 / F12 gate P3
// item 5 exemplar genegroup.service.js:10, named over this service's five
// CGI query seams): every dynamic group id wraps in encodeURIComponent at
// the concatenation. The why (D1's evidence basis): the genegroup CGIs
// read the id via Apache2::Request->param('id'), which splits the query
// into name=value pairs BEFORE validation (libapreq2 url-decodes each
// pair), so a raw '&', '%', '+' or space inside the concatenated id
// arrives split or transformed rather than as the id's identity — and a
// raw '#' truncates the request at the browser, the server never seeing
// the tail (RFC 3986 §3.4/§3.5). The CGI-side 400/204 validation is real
// but coincidental, not by-construction — the encode closes the class by
// construction. Digits pass encodeURIComponent byte-identically (the MDN
// escape set), so every valid group id emits the same request URL as
// before — zero live behavior change. The static literals (the '?id='
// prefix, the '&recursive=true' tail below) stay raw — static and
// well-formed; getGroupIndex is param-less, out of class.
export default class Genegroup {
  constructor($http, $q){
    'ngInject';
    
    this._$http = $http;
    this._$q = $q;
  }

  getGroup(id){
    const baseurl = '/cgi-bin/genegroup/group';
    const url = baseurl + '?id=' + encodeURIComponent(id);
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));  
  }

  getConnections(id){
    const baseurl = '/cgi-bin/genegroup/connections';
    const url = baseurl + '?id=' + encodeURIComponent(id);
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }

  getGroupIndex(){
    const url = '/cgi-bin/genegroup/index';
    return this._$http.get(url);
  }

  getLocusTypeStats(id){
    const baseurl = '/cgi-bin/genegroup/locus-type-stats';
    const url = baseurl + '?id=' + encodeURIComponent(id);
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
  
  getRecursiveLocusTypeStats(id){
    const baseurl = '/cgi-bin/genegroup/locus-type-stats';
    const url = baseurl + '?id=' + encodeURIComponent(id) + '&recursive=true';
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
  
  getGenesRecursively(id){
    const baseurl = '/cgi-bin/genegroup/all-genes-under-hierarchy';
    const url = baseurl + '?id=' + encodeURIComponent(id);
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
}