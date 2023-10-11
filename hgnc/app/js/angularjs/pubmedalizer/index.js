import angular from 'angular';
import 'angular-spinner';

const pubModule = angular.module('hgnc.pubmedalizer', ['angularSpinner']);

import EuropePMC from './pubmedalizer.service';
angular.module('hgnc.pubmedalizer').service('EuropePMC', EuropePMC);

import Pubmedalizer from './pubmedalizer.component';
angular.module('hgnc.pubmedalizer').component('pubmedalizer', Pubmedalizer);

export default pubModule;