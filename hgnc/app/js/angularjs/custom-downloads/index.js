import angular from 'angular';
import 'ng-table';

let custDMod = angular.module('hgnc.customDownloads', ['ngTable']);

import formFields from './custom-downloads.constant';
angular.module('hgnc.customDownloads').constant('formFields', formFields);

import CustomDownloadsCtrl from './custom-downloads.controller';
angular.module('hgnc.customDownloads').controller('CustomDownloadsCtrl', CustomDownloadsCtrl);

export default custDMod;