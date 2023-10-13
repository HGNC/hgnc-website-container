import angular from 'angular';
import 'jquery';
import 'bootstrap';
import './../main';
import constants  from './config/app.constants';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './feedback';


require('./../../css/feedback-bf.css');

const requires = [
  'templates',
  'vgnc.components',
  'vgnc.feedback'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').constant('AppConstants', constants);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});