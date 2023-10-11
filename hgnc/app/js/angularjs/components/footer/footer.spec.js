import angular from 'angular';
import 'angular-mocks';
import './../../config/app.templates';
import '../index.js';

describe('footer component', () => {
  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));
  describe('Test component controller', () => {
    
    let $componentController, ctrl;
    
    beforeEach(angular.mock.inject((_$componentController_) => {
      $componentController = _$componentController_;
    }));

    beforeEach(() => {
      ctrl = $componentController('hgncFooter');
    });

    it('should contain the correct defaults', () => {
      expect(ctrl.dataListIsCollapsed).toBe(true);
      expect(ctrl.toolsListIsCollapsed).toBe(true);
      expect(ctrl.aboutListIsCollapsed).toBe(true);
      expect(ctrl.helpListIsCollapsed).toBe(true);
      expect(ctrl.downloadsListIsCollapsed).toBe(true);
      expect(ctrl.contactListIsCollapsed).toBe(true);
      expect(ctrl.newsListIsCollapsed).toBe(true);
    });
  });

  describe('Test component', () => {
    let element, scope, compile;
    
    beforeEach(angular.mock.inject((_$rootScope_, _$compile_) => {
      scope = _$rootScope_.$new();
      compile = _$compile_;
      element = compile(angular.element('<hgnc-footer></hgnc-footer>'))(scope);
    }));

    it('should become a footer', () => {
      scope.$digest();
      expect(element.find('footer')).toBeDefined();
    });
  });
});