import angular from 'angular';
//import 'angular-ui-bootstrap';
import 'angular-bootstrap-show-errors';

// Mount on window for testing
let requestModule = angular.module('vgnc.requestSymbol', [
  'ui.bootstrap.showErrors'
]);

import RequestSymbol from './request-symbol.service';
angular.module('vgnc.requestSymbol').service('RequestSymbol', RequestSymbol);

import RequestSymbolCtrl from './request-symbol.controller';
angular.module('vgnc.requestSymbol').controller('vgncRequestSymbolCtrl', RequestSymbolCtrl);

export default requestModule;
