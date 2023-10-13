class GGErrorCtrl {
  constructor($window, $stateParams, $state){
    'ngInject';

    $window.document.title = 'Gene group index | Vertebrate Gene Nomenclature Committee';
    this.title = 'Gene group error';
  }
  
  $onInit(){
    if(this.$transition$){
      const thisState = this.$transition$.to();
      this.error = thisState.data.error;  
    }
  }
}

let GGError = {
  templateUrl: 'genegroup/error/error.html',
  bindings: { $transition$: '<' },
  controller: GGErrorCtrl,
  controllerAs: 'vm'
};

export default GGError;