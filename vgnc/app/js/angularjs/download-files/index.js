import angular from 'angular';

let dFilesMod = angular.module('vgnc.downloadFiles', []);

import DownloadFiles from './download-files.service';
angular.module('vgnc.downloadFiles').service('DownloadFiles', DownloadFiles);

import DownloadFilesCtrl from './download-files.controller';
angular.module('vgnc.downloadFiles').controller('DownloadFilesCtrl', DownloadFilesCtrl);

export default dFilesMod;