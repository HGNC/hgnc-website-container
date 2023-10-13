import angular from 'angular';
import '@uirouter/angularjs';

import './../pubmedalizer';

import 'ng-table';
import 'ng-table-export';
import 'angular-spinner';
import 'angular-sanitize';

// Mount on window for testing 'hgnc.groupMap'
const ggModule = angular.module('vgnc.genegroup', [
  'ui.router', 'ngTable', 'ngTableExport', 'angularSpinner', 'ngSanitize',
  'vgnc.pubmedalizer'
]);


import Genegroup from './genegroup.service';
angular.module('vgnc.genegroup').service('Genegroup', Genegroup);

import GGIndex from './gg-index/index.component';
angular.module('vgnc.genegroup').component('ggIndex', GGIndex);

import GGReport from './report/report.component';
angular.module('vgnc.genegroup').component('ggReport', GGReport);

import GGError from './error/error.component';
angular.module('vgnc.genegroup').component('ggError', GGError);

import ggConfig from './genegroup.config';
angular.module('vgnc.genegroup').config(ggConfig);

angular.module('vgnc.genegroup').run(function($transitions, $trace) {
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
angular.module('vgnc.genegroup').component('genesInNode', GenesInNode);

import GenesInBranch from './report/genes-in-branch/genes-in-branch.component';
angular.module('vgnc.genegroup').component('genesInBranch', GenesInBranch);

import PfamDomDraw from './report/pfam-dom-draw/pfam-dom-draw.component';
angular.module('vgnc.genegroup').component('domDraw', PfamDomDraw);

import Hag from './report/hag/hag.component';
angular.module('vgnc.genegroup').component('hagMap', Hag);


export default ggModule;