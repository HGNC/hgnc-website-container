import angular from 'angular';
import 'angular-bootstrap-show-errors';

// Mount on window for testing
let feedbackModule = angular.module('vgnc.feedback', [
  'ui.bootstrap.showErrors'
]);

import FeedbackService from './feedback.service';
angular.module('vgnc.feedback').service('Feedback', FeedbackService);

import FeedbackCtrl from './feedback.controller';
angular.module('vgnc.feedback').controller('FeedbackCtrl', FeedbackCtrl);

export default feedbackModule;
