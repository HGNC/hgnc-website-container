import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './genegroup';
import './../main';

require('./../../css/genegroup-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.genegroup'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});