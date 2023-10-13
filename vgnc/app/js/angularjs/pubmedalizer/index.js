import angular from 'angular';
import 'angular-spinner';

const pubModule = angular.module('vgnc.pubmedalizer', ['angularSpinner']);

import EuropePMC from './pubmedalizer.service';
angular.module('vgnc.pubmedalizer').service('EuropePMC', EuropePMC);

import Pubmedalizer from './pubmedalizer.component';
angular.module('vgnc.pubmedalizer').component('pubmedalizer', Pubmedalizer);

export default pubModule;