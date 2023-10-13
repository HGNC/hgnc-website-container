class SearchBarCtrl {
  constructor($scope, $window, $location){
    'ngInject';
    
    this._$scope = $scope;
    this._$window = $window;


    this.rowOptions = [
      {value: 'all',      name: 'Search all'},
      {value: 'genes',    name: 'Genes'},
      {value: 'groups',   name: 'Gene groups'},
    ];
    this.selectedRowOption = {value: 'all', name: 'Search all'};
    
    $scope.$watch( () => $location.absUrl(), ( url ) => {
      var patt = /\/tools\/search/;
      if(patt.test(url)){
        switch($location.path()){
          case '/':
            this.selectedRowOption = {value: 'all', name: 'Search all'};
            break;
          case '/all':
            this.selectedRowOption = {value: 'all', name: 'Search all'};
            break;
          case '/genes':
            this.selectedRowOption = {value: 'genes', name: 'Genes'};
            break;
          case '/groups':
            this.selectedRowOption = {value: 'groups', name: 'Gene groups'};
            break;
        }
      }
    });

    if($location.search().query){
      this.query = $location.search().query; 
      this.previousQuery = $location.search().query;
    } else {
      this.query = '';
      this.previousQuery = undefined;
    }
    this.previousType = this.selectedRowOption.value;
  }

  search(option, query) {
    if (this.previousQuery && this.previousQuery === query){
      if (this.previousType === option.value) {
        return;
      }
    }
    this.previousQuery = query;
    this.previousType = option.value;
    switch(option.value){
      case 'all':
        this._$window.location.href = '/tools/search/#!/all?query='+query;
        break;
      case 'genes':
        this._$window.location.href = '/tools/search/#!/genes?query='+query;
        break;
      case 'groups':
        this._$window.location.href = '/tools/search/#!/groups?query='+query;
        break;
    }
    return;
  }

  keypressSearch(keyEvent, option, query) {
    if (keyEvent.which === 13){
      this.search(option, query);
    }
  }
}

let SearchBar = {
  controller: SearchBarCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/search-bar/search-bar.html'
};

export default SearchBar;