import angular from 'angular';
import 'angular-no-captcha';
//import 'angular-ui-bootstrap';
import 'angular-bootstrap-show-errors';

// Mount on window for testing
let requestModule = angular.module('vgnc.requestSymbol', [
  'noCAPTCHA', 'ui.bootstrap.showErrors'
]);

import requestSymbolConfig from './request-symbol.config';
angular.module('vgnc.requestSymbol').config(requestSymbolConfig);

import RequestSymbol from './request-symbol.service';
angular.module('vgnc.requestSymbol').service('RequestSymbol', RequestSymbol);

import vgncRequestSymbolCtrl from './request-symbol.controller';
angular.module('vgnc.requestSymbol').controller('vgncRequestSymbolCtrl', vgncRequestSymbolCtrl);

export default requestModule;