import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './symbol-checker';
import './../main';

require('./../../css/symbol-checker-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.symbolChecker'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});