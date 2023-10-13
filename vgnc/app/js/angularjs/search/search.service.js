export default class Search {
  constructor(Location, $http, $q, $exceptionHandler){
    'ngInject';

    this._Location = Location;
    this._$http = $http;
    this._$q = $q;
    this._$exceptionHandler = $exceptionHandler;
  }

  createURL(){
    const ajaxURL = {
		  '/all': '/cgi-bin/search/all',
		  '/genes': '/cgi-bin/search/gene',
      '/vgncGenes': '/cgi-bin/search/gene',
		  '/groups': '/cgi-bin/search/group',
    };

    let searchURL = ajaxURL[this._Location.path()] || ajaxURL['/all'];

    const params = [];
    const paramObjs = this._Location.search();

    for (let param in paramObjs){
      if( typeof paramObjs[param] === 'string'){
        params.push(param + '=' + paramObjs[param]);
      } else {
        const multiParams = paramObjs[param];
        for (var i=0; i<multiParams.length; i++){
          params.push(param + '=' + multiParams[i]);
        }
      }
    }
    if(params.length){
      searchURL = searchURL + '?' + params.join('&');  
    }
    return searchURL;
  }

  getResults(url){
    url = url || this.createURL();
    const getSearchResultsComplete = (response) => {
      for (let i = 0; i < response.data.documents.length; i++) {
        let j;
        if(response.data.documents[i].type === 'gene'){
          for (j = 0; j < response.data.documents[i].display.length; j++){
            if(response.data.documents[i].display[j].label === 'VGNC ID'){
              response.data.documents[i].url = '/data/gene-symbol-report/#!/vgnc_id/';
              response.data.documents[i].url += response.data.documents[i].display[j].value;
              break;
            }
          }
        }
        if(response.data.documents[i].type === 'group'){
          for (j = 0; j < response.data.documents[i].display.length; j++){
            if(
              response.data.documents[i].display[j].label === 'VGNC Group ID' ||
              response.data.documents[i].display[j].label === 'VGNC Group ID'
            ){
              response.data.documents[i].url = '/data/genegroup/#!/group/';
              response.data.documents[i].url += response.data.documents[i].display[j].value;
              break;
            }
          }

        }
      }
      const data = {};
      if (response.data.documents) {
        data.documents = response.data.documents;
      }
      if (response.data.facets) {
        data.facets = response.data.facets;
      }
      let facet = '';
      if (response.data.filters) {
        data.filters = response.data.filters;
        data.filters.forEach(filter => {
          facet += `&filter=${filter.key}%3A%22${filter.value}%22`;  
        });
      }
      
      data.pageData = {
        page: response.data.page,
        query: response.data.query,
        rows_in_page: response.data.rows_in_page,
        rows: response.data.rows,
        total_pages: response.data.total_pages,
        num_found: response.data.num_found,
        previous_page: response.data.previous_page,
        url: response.data.url,
        start_row: response.data.start_row,
        filter: facet
      };
      response.data = data;
      return response.data;
    };

    const getSearchResultsFailed = (error) => {
      this._$exceptionHandler('XHR Failed for getSearchResult.' + error.data);
      this._$q.reject(error);
    };

    return this._$http.get(url)
                .then(getSearchResultsComplete)
                .catch(getSearchResultsFailed);
  }

  getMoreResults(option){
    let url = this.createURL();
    if(url.match(/rows=\d*/g)){
      url = url.replace(/rows=\d*/, `rows=${option.id}`);
    } else if(url.match(/\?/g)) {
      url = `${url}&rows=${option.id}`;
    }
    else {
      url = `${url}?rows=${option.id}`;
    }
    return this.getResults(url);
  }
  
}