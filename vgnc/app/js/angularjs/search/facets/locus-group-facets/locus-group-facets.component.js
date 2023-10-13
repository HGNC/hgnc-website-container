import FacetsCtrl from "../facets.controller";

const LocusGroupFacets = {
  templateUrl: "search/facets/locus-group-facets/locus-group-facets.html",
  bindings: {
    facets: "<",
    start: "<",
    rows: "<",
    query: "<",
    filters: "<",
    url: "<"
  },
  controller: FacetsCtrl
};

export default LocusGroupFacets;