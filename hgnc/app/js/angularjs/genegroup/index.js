import angular from 'angular';
import '@uirouter/angularjs';

import './../pubmedalizer';

import 'ng-table';
import 'ng-table-export';
import 'angular-spinner';
import 'angular-sanitize';

// Mount on window for testing 'hgnc.groupMap'
const ggModule = angular.module('hgnc.genegroup', [
  'ui.router', 'ngTable', 'ngTableExport', 'angularSpinner', 'ngSanitize',
  'hgnc.pubmedalizer'
]);

import Genegroup from './genegroup.service';
angular.module('hgnc.genegroup').service('Genegroup', Genegroup);

import GGIndex from './gg-index/index.component';
angular.module('hgnc.genegroup').component('ggIndex', GGIndex);

import GGReport from './report/report.component';
angular.module('hgnc.genegroup').component('ggReport', GGReport);

import GGError from './error/error.component';
angular.module('hgnc.genegroup').component('ggError', GGError);

import ggConfig from './genegroup.config';
angular.module('hgnc.genegroup').config(ggConfig);

import ggCanonicalRun from './canonical.run';
angular.module('hgnc.genegroup').run(ggCanonicalRun);

// Registered AFTER the canonical run block on purpose: same-criteria
// $transitions.onSuccess hooks run in registration order, so the canonical
// href is computed from the pre-conversion URL before the path bridge
// rewrites the address bar to the F11 path form — the shipped
// fragment-form canonical byte-form stays intact until Task 4's
// pre-sanctioned supersession flips it (the symbol-report index.js
// ordering-comment precedent, carried).
import ggPathBridgeRun from './path-bridge.run';
angular.module('hgnc.genegroup').run(ggPathBridgeRun);

angular.module('hgnc.genegroup').run(function($transitions, $trace) {
  'ngInject';
  
  $transitions.onError({ }, function(trans) {
    const err = trans.error();
    const errorState = trans.router.stateService.get('error');
    errorState.data = {error: err};
    const hello = trans.router.stateService.go(errorState);
    return hello;
  });

});

import GenesInNode from './report/genes-in-node/genes-in-node.component';
angular.module('hgnc.genegroup').component('genesInNode', GenesInNode);

import GenesInBranch from './report/genes-in-branch/genes-in-branch.component';
angular.module('hgnc.genegroup').component('genesInBranch', GenesInBranch);

import PfamDomDraw from './report/pfam-dom-draw/pfam-dom-draw.component';
angular.module('hgnc.genegroup').component('domDraw', PfamDomDraw);

import Hag from './report/hag/hag.component';
angular.module('hgnc.genegroup').component('hagMap', Hag);


export default ggModule;