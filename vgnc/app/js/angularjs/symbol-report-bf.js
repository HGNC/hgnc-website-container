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
  'vgnc.components',
  'vgnc.symbolReport'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});