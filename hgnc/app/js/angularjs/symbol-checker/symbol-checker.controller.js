import angular from 'angular';

export default class SymbolCheckerCtrl {

  constructor($scope, $window, Modernizr, $exceptionHandler,
    SymbolChecker, NgTableParams){
    'ngInject';
    this._$scope = $scope;
    this._$window = $window;
    this._SymbolChecker = SymbolChecker;
    this._$exceptionHandler = $exceptionHandler;
    this._NgTableParams = NgTableParams;

    this.browser = {
      supportsFileReading: Modernizr.filereader
    };
    this.spin = false;
    this.case = 'insensitive';
    this.output = 'html';
    this.approved = true;
    this.previous = true;
    this.synonym = true;
    this.withdrawn = true;
    this.unmatched = true;
    this.message = undefined;
    this.queries = [];
    this.query = undefined;
    this.data = undefined;
    this.error = undefined;
    angular.element('input[type=\'file\']').val(null);

    $scope.$watch('vm.query', (newVal, oldVal) => {
      if(typeof newVal !== 'undefined' && /\S/.test(newVal)){
        this.queries = [];
        angular.element('input[type=\'file\']').val(null);
        const queryStr = newVal.replace(/^\s+|\s+$/gm,'');
        this.queries = queryStr.replace( /,\s*|\s+/g, ' ' ).split( ' ' );
      }
    }, true);
  }

  fileChanged(files){
    const reader = new this._$window.FileReader();
    reader.onload = (event) => {
      // The file's text will be printed here
      const queryStr = event.target.result;
      if(! queryStr) return;
      this._$scope.$apply(() => {
        this.query = queryStr;
      });
    };
    reader.readAsText(files[0]);
  }

  reset(){
    this.case = 'insensitive';
    this.output = 'html';
    this.approved = true;
    this.previous = true;
    this.synonym = true;
    this.withdrawn = true;
    this.unmatched = true;
    this.message = undefined;
    this.queries = [];
    this.query = undefined;
    this.data = undefined;
    this.error = undefined;
    angular.element('input[type=\'file\']').val(null);
  };

  send(){
    this.error = undefined;
    this.message = undefined;
    this.data = undefined;
    this.spin = true;
    this._SymbolChecker.submit({
        case:      this.case,
        output:    this.output,
        approved:  this.approved,
        previous:  this.previous,
        synonyms:  this.synonym,
        withdrawn: this.withdrawn,
        unmatched: this.unmatched,
        queries:   this.queries
      }).then((response) => {
        this.data = response.data;
        this.spin = false;
        if (! this.data){
          if(response.status !== 204){
            this._$exceptionHandler('Unknown error. No status returned');
          } else {
            this.message = 'No results found for any of the symbols provided';
          }
        } else {
          const data = this.data;
          this.tableParams = new this._NgTableParams({}, { dataset: data});
        }
      }).catch((error) => {
        this.spin = false;
        this.error = error.statusText;
        this._$exceptionHandler(error);
      });
  };
}