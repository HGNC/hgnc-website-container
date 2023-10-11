import angular from 'angular';
import 'angular-mocks';

import '../index.js';


describe('a-external-to-tab directive', () => {
  let scope, $compile, element;
  
  beforeEach(angular.mock.module("hgnc.components"));

  beforeEach(angular.mock.inject((_$rootScope_, _$compile_) => {
    scope = _$rootScope_.$new();
    $compile = _$compile_;
    element = $compile('<a href="http://www.google.co.uk" external-to-tab >link</a>')(scope);
    scope.$digest();
  }));

  it('should set target attribute', () => {
    const target = element.attr('target');
    expect(target).toEqual('_blank');
  });

  it('should set class attribute', () => {
    const style = element.attr('class');
    expect(style).toMatch(/external/);
  });
});
  