import angular from "angular";
import 'ngQueue';
import 'file-saver';
import "@uirouter/angularjs";
import 'angular-file-saver';
import "angular-spinner";
import Modernizr from 'modernizr';
import "./../services";
import "./../filters";

const searchModule = angular.module("hgnc.search", [
  "angularSpinner",
  "hgnc.services",
  "hgnc.filters",
  'ngQueue',
  'ngFileSaver'
]);

angular.module('hgnc.search').constant('Modernizr', Modernizr);

import Search from "./search.service";
angular.module("hgnc.search").service("Search", Search);

import SearchFileSaver from './download/file-saver.service';
angular.module('hgnc.search').service('SearchFileSaver', SearchFileSaver);

import SearchForm from "./search.component";
angular.module("hgnc.search").component("searchForm", SearchForm);

import AppliedFacets from "./applied-facets/applied-facets.component";
angular.module("hgnc.search").component("appliedFacets", AppliedFacets);

import FilterControl from "./filter-control/filter-control.component";
angular.module("hgnc.search").component("filterControl", FilterControl);

import ItemsPerPage from "./items-per-page/items-per-page.component";
angular.module("hgnc.search").component("itemsPerPage", ItemsPerPage);

import Download from "./download/download.component";
angular.module("hgnc.search").component("download", Download);

import StatusFacets from "./gene-facets/status-facets/status-facets.component";
angular.module("hgnc.search").component("statusFacets", StatusFacets);

import TagFacets from "./gene-facets/tag-facets/tag-facets.component";
angular.module("hgnc.search").component("tagFacets", TagFacets);

import LocusGroupFacets from "./gene-facets/locus-group-facets/locus-group-facets.component";
angular.module("hgnc.search").component("locusGroupFacets", LocusGroupFacets);

import NotFound from "./not-found/not-found.component";
angular.module("hgnc.search").component("notFound", NotFound);

import PageFacets from "./page-facets/page-facets.component";
angular.module("hgnc.search").component("pageFacets", PageFacets);

import Paginator from "./paginator/paginator.component";
angular.module("hgnc.search").component("searchPaginator", Paginator);

import Results from "./results/results.component";
angular.module("hgnc.search").component("searchResults", Results);

export default searchModule;
