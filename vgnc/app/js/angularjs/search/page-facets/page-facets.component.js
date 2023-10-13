import PageFacetsCtrl from './page-facets.controller';

const PageFacets = {
  templateUrl: 'search/page-facets/page-facets.html',
  bindings: {
    facets: '<',
    start: '<',
    rows: '<',
    query: '<'
  },
  controller: PageFacetsCtrl
};

export default PageFacets;