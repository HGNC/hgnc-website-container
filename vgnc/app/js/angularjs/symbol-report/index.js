import angular from "angular";
import "@uirouter/angularjs";

import "file-saver";
import "angular-file-saver";
import 'angular-sanitize';
import 'ng-showdown';
import "./../pubmedalizer";
import "angular-spinner";
import "file-saver";
import "angular-file-saver";

const srModule = angular.module('vgnc.symbolReport', [
  'ui.router',
  'angularSpinner',
  'ngFileSaver',
  'ngSanitize',
  'ng-showdown',
  'vgnc.pubmedalizer'
]);


import SymbolReport from "./symbol-report.service";
angular.module("vgnc.symbolReport").service("SymbolReport", SymbolReport);

import SRIndex from './index/index.component';
angular.module('vgnc.symbolReport').component('srIndex', SRIndex);

import SRError from './error/error.component';
angular.module('vgnc.symbolReport').component('srError', SRError);

import SReport from './symbol-report/symbol-report.component';
angular.module('vgnc.symbolReport').component('sReport', SReport);

import HGNCDataPanel from "./symbol-report/report/data-panel/data-panel.component";
angular.module("vgnc.symbolReport").component("hgncDataPanel", HGNCDataPanel);

import ExtResPanel from "./symbol-report/report/external-resources/external-resources-panel.component";
angular.module("vgnc.symbolReport").component("extResPanelBody", ExtResPanel);

import GenePanel from "./symbol-report/report/external-resources/gene-panel/gene-panel.component";
angular.module("vgnc.symbolReport").component("genePanel", GenePanel);

import NucleotidePanel from "./symbol-report/report/external-resources/nucleotide-panel/nucleotide-panel.component";
angular
  .module("vgnc.symbolReport")
  .component("nucleotidePanel", NucleotidePanel);

import ProteinPanel from "./symbol-report/report/external-resources/protein-panel/protein-panel.component";
angular.module("vgnc.symbolReport").component("proteinPanel", ProteinPanel);

import ReferencePanel from "./symbol-report/report/external-resources/reference-panel/reference-panel.component";
angular.module("vgnc.symbolReport").component("referencePanel", ReferencePanel);

import SpecialistPanel from "./symbol-report/report/external-resources/specialist-panel/specialist-panel.component";
angular
  .module("vgnc.symbolReport")
  .component("specialistPanel", SpecialistPanel);

import HomologPanel from "./symbol-report/report/external-resources/homolog-panel/homolog-panel.component";
angular.module("vgnc.symbolReport").component("homologPanel", HomologPanel);

import Curated from "./symbol-report/report/curated/curated.component";
angular.module("vgnc.symbolReport").component("curated", Curated);

import Tag from "./symbol-report/report/tag/tag.component";
angular.module("vgnc.symbolReport").component("tag", Tag);

import srConfig from './symbol-report.config';
angular.module('vgnc.symbolReport').config(srConfig);

angular.module('vgnc.symbolReport').run(function($transitions, $trace) {
  'ngInject';

  $transitions.onError({ }, function(trans) {
    const err = trans.error();
    const errorState = trans.router.stateService.get('error');
    errorState.data = {error: err};
    const hello = trans.router.stateService.go(errorState);
    return hello;
  });

});

export default srModule;