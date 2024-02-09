class RequestSymbolCtrl {
  constructor($scope, $exceptionHandler, RequestSymbol, Modal){
    'ngInject';
    this._$scope = $scope;
    this._$exceptionHandler = $exceptionHandler;
    this._RequestSymbol = RequestSymbol;
    this._Modal = Modal;
    var temp = this._RequestSymbol.species();
    
    this.groupName = '';
    this.firstName = '';
    this.email = '';
    this.affiliation = '';
    this.pubStatus = 'unpublished';
    this.pubInfo = '';
    this.symbol = '';
    this.geneName = '';
    this.species = 'Chimpanzee';
    this.chrm = '';
    this.alias = '';
    this.extGeneID = '';
    this.seqAccID = '';
    this.dnaSeq = '';
    this.protSeq = '';
    this.comments = '';
    this.consent = false;
    this.captchaError = false;
    this.spin = false;
  }
  
  $onInit(){ 
    this.setSpecies();
  }

  send(){
    this._$scope.$broadcast('show-errors-check-validity');
    if (this._$scope.requestForm.$valid && this._$scope.gRecaptchaResponse) {
      let consent = this.consent ? '10-Mar-2021' : 'None';
      this.spin = true;
      this._RequestSymbol.submit({
        groupName:              this.groupName,
        firstName:              this.firstName,
        email:                  this.email,
        affiliation:            this.affiliation,
        pubStatus:              this.pubStatus,
        pubInfo:                this.pubInfo,
        symbol:                 this.symbol,
        geneName:               this.geneName,
        species:                this.species,
        chrm:                   this.chrm,
        alias:                  this.alias,
        extGeneID:              this.extGeneID,
        seqAccID:               this.seqAccID,
        dnaSeq:                 this.dnaSeq,
        protSeq:                this.protSeq,
        comments:               this.comments,
        consent:                consent,
        _subject:               'VGNC Gene Symbol Request',
        'g-recaptcha-response': this._$scope.gRecaptchaResponse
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
    this.groupName = '';
    this.firstName = '';
    this.email = '';
    this.affiliation = '';
    this.pubStatus = 'unpublished';
    this.pubInfo = '';
    this.symbol = '';
    this.geneName = '';
    this.species = 'Chimpanzee';
    this.chrm = '';
    this.alias = '';
    this.extGeneID = '';
    this.seqAccID = '';
    this.dnaSeq = '';
    this.protSeq = '';
    this.comments = '';
    this.consent = false;
    this.captchaError = false;
  }

  setSpecies() {
    const temp = this._RequestSymbol.species;
    this._RequestSymbol.species()
    .then((response) => {
      this.speciesList = response.data;
    });
  }
  
  successModal() {
    let content = `Your request has been forwarded to the VGNC and we will respond to you in due course using the email address ${this.email}.`;
    content = `${content} If you have anything extra to add please email vgnc@genenames.org.`
    this._Modal.open({
      title: 'Thank you for your gene symbol request',
      content: content
    }); 
  }

  failModal(error) {
    this._Modal.open({
      title: 'Request not submitted',
      content: error
    });
  }
}

export default RequestSymbolCtrl;