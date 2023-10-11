import angular from 'angular';
import 'angular-mocks';

import './index.js';


describe('Variable store', () => {
  beforeEach(angular.mock.module("hgnc.components"));

  
  it('should store from attribute', angular.mock.inject(($rootScope, $compile) => {
    $rootScope.Test = 'OK';
    const element = $compile('<div vstore="isOK=Test"></div>')($rootScope);
    $rootScope.$digest();
    expect($rootScope.isOK).toEqual('OK');
  }));
    
});