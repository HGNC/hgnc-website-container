import angular from 'angular';
import 'angular-spinner';
import 'angular-sanitize';

const pubModule = angular.module('vgnc.pubmedalizer', [
    'angularSpinner',
    'ngSanitize',
]);

import EuropePMC from './pubmedalizer.service';
angular.module('vgnc.pubmedalizer').service('EuropePMC', EuropePMC);

import Pubmedalizer from './pubmedalizer.component';
angular.module('vgnc.pubmedalizer').component('pubmedalizer', Pubmedalizer);

export default pubModule;