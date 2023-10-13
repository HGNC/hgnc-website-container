import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './download-files';
import './../main';

require('./../../css/download-files-bf.css');

const requires = [
  'templates',
  'vgnc.components',
  'vgnc.downloadFiles'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});