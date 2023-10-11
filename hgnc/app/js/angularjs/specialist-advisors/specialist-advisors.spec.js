import angular from 'angular';
import 'angular-mocks';
import './index.js';

const jasmine = window.jasmine;

describe('SpecialistAdvisors', () => {
  beforeEach(angular.mock.module('hgnc.specialistAdvisors'));
  describe('specialist-advisors.service', () => {
    let Service, $httpBackend, $q, $http;
    beforeEach(angular.mock.inject((SpecialistAdvisors, $injector) => {
      Service = SpecialistAdvisors;
      $httpBackend = $injector.get('$httpBackend');
      $q = $injector.get('$q');
      $http = $injector.get('$http');
    }));

    afterEach(() => {
      $httpBackend.verifyNoOutstandingRequest();
      $httpBackend.verifyNoOutstandingExpectation();
    });

    it('should exist', () => expect(Service).toBeDefined());

    describe('.constructor()', () => {
      it('should have a $q', () => expect(Service._$q).toBeDefined());
      it('should have a $http', () => expect(Service._$http).toBeDefined());
    });

    describe('.getAllAdvisors()', () => {
      let requestHandler;
      beforeEach(() => {
        requestHandler = $httpBackend.whenGET('/cgi-bin/advisor/index');
        requestHandler.respond(200, 'OK');
      });
      it('should exist', () => expect(Service.getAllAdvisors).toBeDefined());
      it('should use GET and return a successful index', () => {
        Service.getAllAdvisors().then((res) => {
          expect(res).toBeDefined();
        });
        $httpBackend.flush();
      });
    });
  });
  describe('specialist-advisors.controller', () => {
    let $controller, ctrl, scope, $q;

    beforeEach(angular.mock.inject(($injector) => {
      $controller = $injector.get('$controller');
      $q = $injector.get('$q');
      scope = $injector.get('$rootScope').$new();
    }));

    beforeEach(function() {
      ctrl = $controller('SpecialistAdvisorsCtrl', { $scope: scope });
    });

    it('should exist', () => expect(ctrl).toBeDefined());

    describe('.constructor()', () => {
      beforeEach(() => {
        const deferred = $q.defer();
        deferred.resolve({
          data: [{
            advisors: [{
              name: 'Me',
              address: 'Here'
            }]
          }]
        });
        spyOn(ctrl.service, 'getAllAdvisors').and.returnValue(deferred.promise);
      });
      it('should set error to undefined', () => expect(ctrl.error).toBeUndefined());
      it('should set message to undefined', () => expect(ctrl.message).toBeUndefined());
      it('should set data to undefined', () => expect(ctrl.data).toBeUndefined());
      it('should set spin to true', () => expect(ctrl.spin).toBe(true));
      describe('$onInit()', () => {
        beforeEach(() => {
          ctrl.$onInit();
          scope.$digest();
        });
        it('should call getAllAdvisors() from the service', () => expect(ctrl.service.getAllAdvisors).toHaveBeenCalled());
        it('should store the data', () => expect(ctrl.data).toBeDefined());
        it('should add advisorText to data', () => expect(ctrl.data[0].advisorText).toBe('Me Here '));
        it('should set spin to false', () => expect(ctrl.spin).toBe(false));
        it('should create a table', () => expect(ctrl.tableParams).toBeDefined());
      });
      
    });

  });
});