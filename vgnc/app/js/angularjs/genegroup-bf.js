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
  'vgnc.components',
  'vgnc.genegroup'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});