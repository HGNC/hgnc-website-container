import 'jquery';
import 'bootstrap';
import './../main';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './specialist-advisors';


require('./../../css/specialist-advisors-bf.css');

const requires = [
  'templates',
  'vgnc.components',
  'vgnc.specialistAdvisors'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});