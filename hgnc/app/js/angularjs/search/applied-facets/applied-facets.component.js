class AppliedFacetsCtrl {
  constructor($window){
    'ngInject';
    this._$window = $window;
  }

  remove(filter) {
    let url = `/tools/search/#!/?query=${this.query}`;
    this.filters.forEach(f => {
      if (f !== filter) {
        url += `&filter=${f}`;
      }
    });
    this._$window.location.href = url;
  }

  label(filter) {
    let label = filter.split(/:/)[1]
    label = label.replace(/"/g,"");
    label = label.charAt(0).toUpperCase() + label.slice(1);
    return label;
  }
}

const AppliedFacets = {
  templateUrl: 'search/applied-facets/applied-facets.html',
  bindings: {
    filters: '<',
    query: '<',
    searchTitle: '<'
  },
  controller: AppliedFacetsCtrl
};

export default AppliedFacets;