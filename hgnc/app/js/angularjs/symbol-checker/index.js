import angular from 'angular';

import 'ng-table';
import 'ng-table-export';
import 'angular-spinner';

import Modernizer from 'modernizr';

let symCheckMod = angular.module('hgnc.symbolChecker', [
	'ngTable', 'ngTableExport', 'angularSpinner'
]);

angular.module('hgnc.symbolChecker').constant('Modernizr', Modernizr);

import SymbolChecker from './symbol-checker.service';
angular.module('hgnc.symbolChecker').service('SymbolChecker', SymbolChecker);

import SymbolCheckerCtrl from './symbol-checker.controller';
angular.module('hgnc.symbolChecker').controller('SymbolCheckerCtrl', SymbolCheckerCtrl);

export default symCheckMod;