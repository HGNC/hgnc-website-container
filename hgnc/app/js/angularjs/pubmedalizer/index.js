import angular from 'angular';
import 'angular-spinner';
import 'angular-sanitize';

const pubModule = angular.module('hgnc.pubmedalizer', [
    'angularSpinner',
    'ngSanitize',
]);

import EuropePMC from './pubmedalizer.service';
angular.module('hgnc.pubmedalizer').service('EuropePMC', EuropePMC);

import Pubmedalizer from './pubmedalizer.component';
angular.module('hgnc.pubmedalizer').component('pubmedalizer', Pubmedalizer);

export default pubModule;