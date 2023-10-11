import angular from 'angular';
import '@uirouter/angularjs';

let servModule = angular.module('hgnc.services', ['ui.router']);

import Location from './location.service';
angular.module('hgnc.services').service('Location', Location);

export default servModule;