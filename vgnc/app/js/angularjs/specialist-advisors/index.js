import angular from "angular";

import "ng-table";
import "angular-spinner";

let specAdModule = angular.module("vgnc.specialistAdvisors", [
  "ngTable", "angularSpinner"
]);

import SpecialistAdvisors from "./specialist-advisors.service";
angular.module("vgnc.specialistAdvisors").service("SpecialistAdvisors", SpecialistAdvisors);

import SpecialistAdvisorsCtrl from "./specialist-advisors.controller";
angular.module("vgnc.specialistAdvisors").controller("SpecialistAdvisorsCtrl", SpecialistAdvisorsCtrl);

export default specAdModule;