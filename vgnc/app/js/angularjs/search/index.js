import angular from "angular";

import "@uirouter/angularjs";

import "angular-spinner";
import "./../services";
import "./../filters";


let searchModule = angular.module("vgnc.search", [
  "ui.router",
  "angularSpinner",
  "vgnc.services",
  "vgnc.filters"
]);

import searchConfig from "./search.config";
angular.module("vgnc.search").config(searchConfig);

import Search from "./search.service";
angular.module("vgnc.search").service("Search", Search);

import SearchAll from "./search-all/all.component";
angular.module("vgnc.search").component("searchAll", SearchAll);

import SearchGene from "./search-gene/gene.component";
angular.module("vgnc.search").component("searchGene", SearchGene);

import SearchGroup from "./search-group/group.component";
angular.module("vgnc.search").component("searchGroup", SearchGroup);

import AppliedFacets from "./applied-facets/applied-facets.component";
angular.module("vgnc.search").component("appliedFacets", AppliedFacets);

import FilterControl from "./filter-control/filter-control.component";
angular.module("vgnc.search").component("filterControl", FilterControl);

import ItemsPerPage from "./items-per-page/items-per-page.component";
angular.module("vgnc.search").component("itemsPerPage", ItemsPerPage);

import SpeciesFacets from "./species-facets/species-facets.component";
angular.module("vgnc.search").component("speciesFacets", SpeciesFacets);

import StatusFacets from "./gene-facets/status-facets/status-facets.component";
angular.module("vgnc.search").component("statusFacets", StatusFacets);

import LocusGroupFacets from "./facets/locus-group-facets/locus-group-facets.component";
angular.module("vgnc.search").component("locusGroupFacets", LocusGroupFacets);

import NotFound from "./not-found/not-found.component";
angular.module("vgnc.search").component("notFound", NotFound);

import PageFacets from "./page-facets/page-facets.component";
angular.module("vgnc.search").component("pageFacets", PageFacets);

import Paginator from "./paginator/paginator.component";
angular.module("vgnc.search").component("searchPaginator", Paginator);

import Results from "./results/results.component";
angular.module("vgnc.search").component("searchResults", Results);

export default searchModule;
