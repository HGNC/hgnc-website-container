class AppliedFacetsCtrl {
  constructor($window){
    "ngInject";
    this._$window = $window;
  }

  remove(filter) { 
    let url = `${this.url}?query=${this.query}`;
    this.filters.forEach(f => {
      if (f.key !== filter.key) {
        url += `&filter=${f.key}%3A%22${f.value}%22`;
      }
    });
    this._$window.location.href = url;
  }
}

const AppliedFacets = {
  templateUrl: "search/applied-facets/applied-facets.html",
  bindings: {
    filters: "<",
    query: "<",
    searchTitle: "<",
    url: "<",
  },
  controller: AppliedFacetsCtrl
};

export default AppliedFacets;