import angular from 'angular';
import 'ngQueue';
import 'file-saver';
import 'angular-ui-bootstrap';
import 'angular-file-saver';
import Modernizr from 'modernizr';


const hcopModule = angular.module('hgnc.hcop', [
  'ngQueue', 'ngFileSaver', 'ui.bootstrap'
]);

angular.module('hgnc.hcop').constant('Modernizr', Modernizr);

import HCOP from './hcop.service';
angular.module('hgnc.hcop').service('HCOP', HCOP);

import HCOPFileSaver from './file-saver.service';
angular.module('hgnc.hcop').service('HCOPFileSaver', HCOPFileSaver);

import BulkDownload from './bulk-download/bulk-download.component';
angular.module('hgnc.hcop').component('hcopBulkDownload', BulkDownload);

import Form from './form/form.component';
angular.module('hgnc.hcop').component('hcopForm', Form);

import Prediction from './prediction/prediction.component';
angular.module('hgnc.hcop').component('hcopPrediction', Prediction);

import Result from './result/result.component';
angular.module('hgnc.hcop').component('hcopResult', Result);

export default hcopModule;