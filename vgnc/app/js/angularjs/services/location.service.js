import angular from 'angular';

export default class Location {
  
  constructor($location, $rootScope, $urlService){
    'ngInject';

    this._$location = $location;
    this._$rootScope = $rootScope;
    this._$urlService = $urlService;
  }

  search(){
    return this._$location.search();
  }

  path(){
    return this._$location.path();
  }

  changeURLParam(param, val, reload) {
    var original = this._$location.search;
    if (reload === false) {
        var lastRoute = this._$urlService.url();
        var un = this._$rootScope.$on('$locationChangeSuccess', () => {
          this._$urlService.url(lastRoute);
          un();
        });
    }
    return original.apply(this._$location, [param, val]);
  }
}