import angular from 'angular';

let filtMod = angular.module('hgnc.filters', []);

import toTrustedHTML from './to-trusted-html.filter.js';
filtMod.filter('toTrustedHTML', toTrustedHTML);

export default filtMod;