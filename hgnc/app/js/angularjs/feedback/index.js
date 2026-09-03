import angular from 'angular';
import 'angular-bootstrap-show-errors';

// Mount on window for testing
let feedbackModule = angular.module('hgnc.feedback', [
  'ui.bootstrap.showErrors'
]);

import FeedbackService from './feedback.service';
angular.module('hgnc.feedback').service('Feedback', FeedbackService);

import FeedbackCtrl from './feedback.controller';
angular.module('hgnc.feedback').controller('FeedbackCtrl', FeedbackCtrl);

export default feedbackModule;
