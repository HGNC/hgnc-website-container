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
  'hgnc.components',
  'hgnc.downloadFiles'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});