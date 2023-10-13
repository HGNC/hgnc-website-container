import angular from 'angular';

let filtMod = angular.module('vgnc.filters', []);

import toTrustedHTML from './to-trusted-html.filter.js';
filtMod.filter('toTrustedHTML', toTrustedHTML);

export default filtMod;