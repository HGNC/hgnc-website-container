import angular from 'angular';
import '@uirouter/angularjs';

let servModule = angular.module('vgnc.services', ['ui.router']);

import Location from './location.service';
angular.module('vgnc.services').service('Location', Location);

export default servModule;