import GeneFacetsCtrl from "./../gene-facets.controller";

const TagFacets = {
  templateUrl: "search/gene-facets/tag-facets/tag-facets.html",
  bindings: {
    facets: "<",
    start: "<",
    rows: "<",
    query: "<",
    filters: "<",
  },
  controller: GeneFacetsCtrl,
};

export default TagFacets;
