class SRErrorCtrl {
    constructor($window, $stateParams, $state){
      'ngInject';
  
      $window.document.title = 'Gene symbol reports | Vertebrate Gene Nomenclature Committee';
      this.title = 'Symbol report error';
    }
    
    $onInit(){
      if(this.$transition$){
        const thisState = this.$transition$.to();
        this.error = thisState.data.error;  
      }
    }
  }
  
  let SymbolReportError = {
    templateUrl: 'symbol-report/error/error.html',
    bindings: { $transition$: '<' },
    controller: SRErrorCtrl,
    controllerAs: 'vm'
  };
  
  export default SymbolReportError;