// Entry module of the symbol-report AngularJS app: wires the app's
// services, components and routes (ui-router) onto 'hgnc.symbolReport'.
// Cross-app dependencies: hgnc.pubmedalizer (live EBI lookups) and
// hgnc.hcop.

import angular from 'angular';
import '@uirouter/angularjs';

import 'file-saver';
import 'angular-file-saver';
import 'angular-sanitize';
import 'ng-showdown';
import './../pubmedalizer';
import 'angular-spinner';
import './../hcop';

const srModule = angular.module('hgnc.symbolReport', [
  'ui.router',
  'angularSpinner',
  'ngFileSaver',
  'ngSanitize',
  'ng-showdown',
  'hgnc.pubmedalizer',
  'hgnc.hcop'
]);

import SymbolReport from './symbol-report.service';
angular.module('hgnc.symbolReport').service('SymbolReport', SymbolReport);

import SRIndex from './index/index.component';
angular.module('hgnc.symbolReport').component('srIndex', SRIndex);

import SRError from './error/error.component';
angular.module('hgnc.symbolReport').component('srError', SRError);

import SReport from './symbol-report/symbol-report.component';
angular.module('hgnc.symbolReport').component('sReport', SReport);
// from symbol report
import HGNCDataPanel from './symbol-report/report/hgnc-data-panel/hgnc-data-panel.component';
angular.module('hgnc.symbolReport').component('hgncDataPanel', HGNCDataPanel);

import ExtResPanel from './symbol-report/report/external-resources/external-resources-panel.component';
angular.module('hgnc.symbolReport').component('extResPanelBody', ExtResPanel);

import GenePanel from './symbol-report/report/external-resources/gene-panel/gene-panel.component';
angular.module('hgnc.symbolReport').component('genePanel', GenePanel);

import NucleotidePanel from './symbol-report/report/external-resources/nucleotide-panel/nucleotide-panel.component';
angular
  .module('hgnc.symbolReport')
  .component('nucleotidePanel', NucleotidePanel);

import OtherResPanel from './symbol-report/report/external-resources/other-res-panel/other-res-panel.component';
angular.module('hgnc.symbolReport').component('otherResPanel', OtherResPanel);

import ProteinPanel from './symbol-report/report/external-resources/protein-panel/protein-panel.component';
angular.module('hgnc.symbolReport').component('proteinPanel', ProteinPanel);

import ReferencePanel from './symbol-report/report/external-resources/reference-panel/reference-panel.component';
angular.module('hgnc.symbolReport').component('referencePanel', ReferencePanel);

import SpecialistPanel from './symbol-report/report/external-resources/specialist-panel/specialist-panel.component';
angular
  .module('hgnc.symbolReport')
  .component('specialistPanel', SpecialistPanel);

import HomologPanel from './symbol-report/report/external-resources/homolog-panel/homolog-panel.component';
angular.module('hgnc.symbolReport').component('homologPanel', HomologPanel);

import ClinicalPanel from './symbol-report/report/external-resources/clinical-panel/clinical-panel.component';
angular.module('hgnc.symbolReport').component('clinicalPanel', ClinicalPanel);

import HGNCCurated from './symbol-report/report/hgnc-curated/hgnc-curated.component';
angular.module('hgnc.symbolReport').component('curated', HGNCCurated);

import HGNCTag from './symbol-report/report/hgnc-tag/hgnc-tag.component';
angular.module('hgnc.symbolReport').component('tag', HGNCTag);

// end from symbol report

import srConfig from './symbol-report.config';
angular.module('hgnc.symbolReport').config(srConfig);

import srCanonicalRun from './canonical.run';
angular.module('hgnc.symbolReport').run(srCanonicalRun);

// Registered AFTER the canonical run block on purpose: same-criteria
// $transitions.onSuccess hooks run in registration order, so the canonical
// href is computed from the pre-conversion URL before the path bridge
// rewrites the address bar to the F6 path form — the shipped fragment-form
// canonical byte-form stays intact until Task 3's pre-sanctioned
// supersession flips it.
import srPathBridgeRun from './path-bridge.run';
angular.module('hgnc.symbolReport').run(srPathBridgeRun);

angular.module('hgnc.symbolReport').run(function($transitions, $trace) {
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