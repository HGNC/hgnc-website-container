import angular from 'angular';
import 'angular-mocks';
import './index.js';

const jasmine = window.jasmine;

describe('Services', () => {
  let Service;
  beforeEach(angular.mock.module('hgnc.services'));
  
  describe('location.service', () => {
    beforeEach(angular.mock.inject((Location) => Service = Location));
    describe('.constructor()', () => {
      it('should have $location', () => {
        expect(Service._$location).toBeDefined();
      });
      it('should have $rootScope', () => {
        expect(Service._$rootScope.constructor.name).toBe('Scope');
      });
      it('should have $urlService', () => {
        expect(Service._$urlService.constructor.name).toBe('UrlService');
      });
    });
    describe('.search()', () => {
      beforeEach(() => {
        spyOn(Service._$location, 'search');
      });
      it('should call $location.search()', () => {
        Service.search();
        expect(Service._$location.search).toHaveBeenCalled();
      });
    });
    describe('.changeURLParam()', () => {
      beforeEach(() => {
        spyOn(Service._$location.search, 'apply');
        spyOn(Service._$urlService, 'url').and.returnValue('/tools/search/#!/genes');
        spyOn(Service._$rootScope, '$on').and.callThrough();
      });
      
      it('should call Service._$location.search.apply', () => {
        Service.changeURLParam('a', 'b', true);
        expect(Service._$location.search.apply).toHaveBeenCalled();
      });

      it('should call Service._$urlService.url()', () => {
        Service.changeURLParam('a', 'b', false);
        expect(Service._$urlService.url).toHaveBeenCalled();
      });

      it('should call Service._$rootScope.$on()', () => {
        Service.changeURLParam('a', 'b', false);
        expect(Service._$rootScope.$on).toHaveBeenCalled();
      });

      it('should call Service._$location.search.apply', () => {
        Service.changeURLParam('a', 'b', false);
        expect(Service._$location.search.apply).toHaveBeenCalled();
      });
    });
  });
});