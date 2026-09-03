import AppConstants from './../config/app.constants';

// Must match the action the backend expects in the reCAPTCHA
// Enterprise assessment (HGNC::CaptchaForm expected_action).
const RECAPTCHA_ACTION = 'feedback';

export default class FeedbackCtrl {
  constructor($scope, $exceptionHandler, Feedback, Modal){
    'ngInject';

    this._$scope = $scope;
    this._$exceptionHandler = $exceptionHandler;
    this._Feedback = Feedback;
    this._Modal = Modal;
    this.name       = '';
    this.email      = '';
    this.message    = '';
    this.consent    = false;
    this.newsletter = false;
    this.changes    = false;
    this.spin = false;
  }

  send(){
    this._$scope.$broadcast('show-errors-check-validity');
    if (this._$scope.feedbackForm.$valid) {
      this.spin = true;
      // The Enterprise script is injected by Google Tag Manager; if it
      // is blocked or still loading, grecaptcha is undefined and the
      // bare call would throw outside any promise chain.
      if (typeof grecaptcha === 'undefined' || !grecaptcha.enterprise) {
        this.spin = false;
        this.failModal('reCAPTCHA is unavailable. Please try again.');
        return;
      }
      grecaptcha.enterprise.ready(() => {
        grecaptcha.enterprise.execute(AppConstants.siteKey, { action: RECAPTCHA_ACTION })
          .then((token) => this._submit(token))
          .catch((error) => {
            // execute() resolves on a native promise outside the
            // Angular digest, so wrap UI updates in $apply.
            this._$scope.$apply(() => {
              this.spin = false;
              this._$exceptionHandler(error);
              this.failModal('reCAPTCHA is unavailable. Please try again.');
            });
          });
      });
    } else {
      this._$exceptionHandler('Invalid form!');
    }
  }

  _submit(token){
    let consent = this.consent ? '10-Mar-2021' : 'None';
    return this._Feedback.submit({
      name:               this.name,
      email:              this.email,
      message:            this.message,
      newsletter:         this.newsletter,
      changes:            this.changes,
      consent:            consent,
      _subject:           'HGNC Feedback',
      'g-recaptcha-response': token
    }).then((data) => {
      this.data = data;
      this.spin = false;
      if (! this.data){
        this.failModal('Unknown error. No status returned');
      } else {
        this.successModal();
        this.resetForm();
      }
    }).catch((error) => {
      this.spin = false;
      this._$exceptionHandler(error);
      this.failModal(`${error.statusText}: ${error.data}`);
    });
  }

  resetForm(){
    this._$scope.$broadcast('show-errors-reset');
    this.name       = '';
    this.email      = '';
    this.message    = '';
    this.consent    = false;
    this.newsletter = false;
    this.changes    = false;
  }

  successModal() {
    this._Modal.open({
      title: 'Thank you for your feedback',
      content: `Your comments have been forwarded to the HGNC team and we shall respond back to you at the following address: ${this.email}`
    });
  }

  failModal(error) {
    this._Modal.open({
      title: 'Feedback not submitted',
      content: error
    });
  }
}
