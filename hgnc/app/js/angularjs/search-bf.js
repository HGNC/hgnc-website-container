import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './services';
import './search';
import './../main';

require('./../../css/search-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.services',
  'hgnc.search'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});