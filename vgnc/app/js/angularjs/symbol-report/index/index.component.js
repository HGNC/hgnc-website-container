class IndexCtrl {
  constructor($window, $exceptionHandler) {
    'ngInject';

    this._$exceptionHandler = $exceptionHandler;
    this.message = undefined;

    $window.document.title = 'Gene symbol reports | Vertebrate Gene Nomenclature Committee';
  }

}

let Index = {
  templateUrl: 'symbol-report/index/index.html',
  controller: IndexCtrl,
  controllerAs: 'vm',
  bindings: {
    response: '<'
  }
};

export default Index;