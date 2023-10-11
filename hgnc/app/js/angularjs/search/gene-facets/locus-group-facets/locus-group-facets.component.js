import GeneFacetsCtrl from '../gene-facets.controller';

const LocusGroupFacets = {
  templateUrl: 'search/gene-facets/locus-group-facets/locus-group-facets.html',
  bindings: {
    facets: '<',
    start: '<',
    rows: '<',
    query: '<',
    filters: '<'
  },
  controller: GeneFacetsCtrl
};

export default LocusGroupFacets;