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
  'hgnc.components',
  'hgnc.feedback'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').constant('AppConstants', constants);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});