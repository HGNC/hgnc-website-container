import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './symbol-report';
import './../main';

require('./../../css/symbol-report-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.symbolReport'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});