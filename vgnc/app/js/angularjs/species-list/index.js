import angular from "angular";

import "ng-table";
import "angular-spinner";

let speciesListModule = angular.module("vgnc.speciesList", [
  "ngTable", "angularSpinner"
]);

import SpeciesList from "./species-list.service";
angular.module("vgnc.speciesList").service("SpeciesList", SpeciesList);

import SpeciesListCtrl from "./species-list.controller";
angular.module("vgnc.speciesList").controller("SpeciesListCtrl", SpeciesListCtrl);

export default speciesListModule;