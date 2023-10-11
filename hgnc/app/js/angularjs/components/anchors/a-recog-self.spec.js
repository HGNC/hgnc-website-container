import angular from 'angular';
import 'angular-mocks';
import './../../config/app.templates';
import '../index.js';

describe('a-recog-self component', () => {

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));
  
  describe('Test component controller', () => {
    
    let $componentController, ctrl;
    
    beforeEach(angular.mock.inject((_$componentController_) => {
      $componentController = _$componentController_;
    }));

    beforeEach(() => {
      const bindings = {href: 'http://www.google.com', bind: 'BRAF'};
      ctrl = $componentController('aRecogSelf', null, bindings);

    });

    it('should expose the bindings', () => {
      expect(ctrl.href).toBeDefined();
      expect(ctrl.href).toEqual('http://www.google.com');
      expect(ctrl.bind).toBeDefined();
      expect(ctrl.bind).toEqual('BRAF');
    });

    it('should contain the correct defaults', () => {
      expect(ctrl.self).toBe(false);
      expect(ctrl.external).toBe(false);
      expect(ctrl.fullHref).toBe('');
    });

    it('should say http://www.google.com is external and not self', () => {
      ctrl.$onInit();
      expect(ctrl.self).toBe(false);
      expect(ctrl.external).toBe(true);
    });

    it('should say / is internal and is self', () => {
      ctrl.href = '/';
      ctrl.$onInit();
      expect(ctrl.self).toBe(true);
      expect(ctrl.external).toBe(false);
    });

    it('should say /news is internal and is not self', () => {
      ctrl.href = '/news';
      ctrl.$onInit();
      expect(ctrl.self).toBe(false);
      expect(ctrl.external).toBe(false);
    });
  });
  
  describe('Test component', () => {
    let element, scope, compile;
    beforeEach(angular.mock.inject((_$rootScope_, _$compile_) => {
      scope = _$rootScope_.$new();
      compile = _$compile_;
      element = compile(angular.element('<a-recog-self data-href="href" data-bind="bind"></a-recog-self>'))(scope);
    }));

    it('should become a span if self', () => {
      scope.href = '/';
      scope.bind = 'ARAF';
      scope.$digest();
      expect(element.find('span').text()).toEqual('ARAF');
    });

    it('should become an <a> if internal but not self', () => {
      scope.href = '/news';
      scope.bind = 'ARAF';
      scope.$digest();
      expect(element.find('a').text()).toEqual('ARAF');
      expect(element.find('a').attr('href')).toEqual('/news');
    });

    it('should become an <a> if external and not self', () => {
      scope.href = 'http://www.google.com';
      scope.bind = 'ARAF';
      scope.$digest();
      expect(element.find('a').text()).toEqual('ARAF');
      expect(element.find('a').attr('href')).toEqual('http://www.google.com');
      expect(element.find('a').attr('external-to-tab')).toBeDefined();
    });
  });
});