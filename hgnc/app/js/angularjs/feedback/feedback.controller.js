export default  class FeedbackCtrl {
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
    this.captchaError = false;
    this.spin = false;
  }

  send(){
    this._$scope.$broadcast('show-errors-check-validity');
    if (this._$scope.feedbackForm.$valid && this._$scope.gRecaptchaResponse) {
      let consent = this.consent ? '10-Mar-2021' : 'None';
      this.spin = true;
      this._Feedback.submit({
        name:               this.name,
        email:              this.email,
        message:            this.message,
        newsletter:         this.newsletter,
        changes:            this.changes,
        consent:            consent,
        _subject:           'HGNC Feedback',
        "g-recaptcha-response": this._$scope.gRecaptchaResponse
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
        console.log(error);
        this.failModal(`${error.statusText}: ${error.data}`);
      });

    } else {
      if(! this._$scope.gRecaptchaResponse){
        this.captchaError = true;
      } else {
        this._$exceptionHandler('Invalid form!');
      }
    }
  }
  
  resetForm(){ 
    this._$scope.$broadcast('show-errors-reset');
    this._$scope.noCaptchaCtrl.reset();
    this.name       = '';
    this.email      = '';
    this.message    = '';
    this.consent    = false;
    this.newsletter = false;
    this.changes    = false;
    this.captchaError = false;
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