import angular from 'angular';

let dFilesMod = angular.module('hgnc.downloadFiles', []);

import DownloadFiles from './download-files.service';
angular.module('hgnc.downloadFiles').service('DownloadFiles', DownloadFiles);

import DownloadFilesCtrl from './download-files.controller';
angular.module('hgnc.downloadFiles').controller('DownloadFilesCtrl', DownloadFilesCtrl);

export default dFilesMod;