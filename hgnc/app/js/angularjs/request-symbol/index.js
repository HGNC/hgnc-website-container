import angular from 'angular';
import 'angular-no-captcha';
//import 'angular-ui-bootstrap';
import 'angular-bootstrap-show-errors';

// Mount on window for testing
let requestModule = angular.module('hgnc.requestSymbol', [
  'noCAPTCHA', 'ui.bootstrap.showErrors'
]);

import requestSymbolConfig from './request-symbol.config';
angular.module('hgnc.requestSymbol').config(requestSymbolConfig);

import RequestSymbol from './request-symbol.service';
angular.module('hgnc.requestSymbol').service('RequestSymbol', RequestSymbol);

import RequestSymbolCtrl from './request-symbol.controller';
angular.module('hgnc.requestSymbol').controller('RequestSymbolCtrl', RequestSymbolCtrl);

export default requestModule;