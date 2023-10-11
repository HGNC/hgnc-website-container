import angular from 'angular';
import 'angular-mocks';

import '../index.js';


describe('ng-anchor-link driective', () => {
  let scope, $compile, element;

  beforeEach(angular.mock.module("hgnc.components"));

  beforeEach(angular.mock.inject((_$rootScope_, _$compile_) => {
    scope = _$rootScope_.$new();
    $compile = _$compile_;
  }));

  it('should fix the "#anchor" link', () => {
    element = $compile('<a href="" ng-anchor="#anchor" >link</a>')(scope);
    scope.$digest();
    expect(element.attr('href')).toEqual('#!/#anchor');
  });

  it('should create a blank link if ""', () => {
    element = $compile('<a href="" ng-anchor="" >link</a>')(scope);
    scope.$digest();
    expect(element.attr('href')).toEqual('');
  });

  it('should not fix the "page#anchor" link', () => {
    element = $compile('<a href="" ng-anchor="page#anchor" >link</a>')(scope);
    scope.$digest();
    expect(element.attr('href')).toEqual('page#anchor');
  });

});