import 'jquery';
import angular from 'angular';
import 'angular-mocks';
import './index.js';

describe('SymbolChecker', () => {
  beforeEach(angular.mock.module('hgnc.symbolChecker'));
  describe('symbol-checker.service', () => {
    let Service, $httpBackend, $q, $http;
    beforeEach(angular.mock.inject((SymbolChecker, $injector) => {
      Service = SymbolChecker;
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
      it('should have a $httpParamSerializerJQLike', () => expect(Service._$httpParamSerializerJQLike).toBeDefined());
      it('should have a $http', () => expect(Service._$http).toBeDefined());
    });

    describe('.submit()', () => {
      let requestHandler;
      beforeEach(() => {
        requestHandler = $httpBackend.whenPOST('/cgi-bin/tools/symbol-check');
        requestHandler.respond(200, 'OK');
      });
      it('should exist', () => expect(Service.submit).toBeDefined());
      it('should use POST and return', () => {
        Service.submit().then((res) => {
          expect(res).toBeDefined();
        });
        $httpBackend.flush();
      });
    });
  });

  describe('symbol-checker.controller', () => {
    let $controller, ctrl, scope, $q;

    beforeEach(angular.mock.inject(($injector) => {
      $controller = $injector.get('$controller');
      $q = $injector.get('$q');
      scope = $injector.get('$rootScope').$new();
    }));

    beforeEach(function() {
      ctrl = $controller('SymbolCheckerCtrl', { $scope: scope });
    });

    it('should exist', () => expect(ctrl).toBeDefined());
    describe('.constructor()', () => {
      it('should have $scope', () => expect(ctrl._$scope).toBeDefined());
      it('should have $window', () => expect(ctrl._$window).toBeDefined());
      it('should have SymbolChecker', () => expect(ctrl._SymbolChecker).toBeDefined());
      it('should have $exceptionHandler', () => expect(ctrl._$exceptionHandler).toBeDefined());
      it('should have NgTableParams', () => expect(ctrl._NgTableParams).toBeDefined());
      it('should have browser', () => expect(ctrl.browser).toBeDefined());

      it('should have spin', () => expect(ctrl.spin).toBe(false));
      it('should have case', () => expect(ctrl.case).toBe('insensitive'));
      it('should have output', () => expect(ctrl.output).toBe('html'));
      it('should have approved', () => expect(ctrl.approved).toBe(true));
      it('should have previous', () => expect(ctrl.previous).toBe(true));
      it('should have synonym', () => expect(ctrl.synonym).toBe(true));
      it('should have withdrawn', () => expect(ctrl.withdrawn).toBe(true));
      it('should have unmatched', () => expect(ctrl.unmatched).toBe(true));
      it('should have message', () => expect(ctrl.message).toBeUndefined());
      it('should have queries', () => expect(ctrl.queries).toBeDefined());
      it('should have query', () => expect(ctrl.query).toBeUndefined());
      it('should have data', () => expect(ctrl.data).toBeUndefined());
      it('should have error', () => expect(ctrl.error).toBeUndefined());
    });

    describe('.fileChanged()', () => {
      it('should exist', () => {
        expect(ctrl.fileChanged).toBeDefined();
      });
    });

    describe('.reset()', () => {
      it('should reset case ', () => expect(ctrl.case).toBe('insensitive'));
      it('should reset output ', () => expect(ctrl.output).toBe('html'));
      it('should reset approved ', () => expect(ctrl.approved).toBe(true));
      it('should reset previous', () => expect(ctrl.previous).toBe(true));
      it('should reset synonym', () => expect(ctrl.synonym).toBe(true));
      it('should reset withdrawn', () => expect(ctrl.withdrawn).toBe(true));
      it('should reset unmatched', () => expect(ctrl.unmatched).toBe(true));
      it('should reset message', () => expect(ctrl.message).toBeUndefined());
      it('should reset queries', () => expect(ctrl.queries).toEqual([]));
      it('should reset query', () => expect(ctrl.query).toBeUndefined());
      it('should reset data', () => expect(ctrl.data).toBeUndefined());
      it('should reset error', () => expect(ctrl.error).toBeUndefined());
    });

    describe('.send()', () => {
      beforeEach(() => {
        const deferred = $q.defer();
        deferred.resolve({
          data: 'OK'
        });
        spyOn(ctrl._SymbolChecker, 'submit').and.returnValue(deferred.promise);
        ctrl.send();
        scope.$digest();
      });
      it('should exist', () => expect(ctrl.send).toBeDefined());
      it('should call SymbolChecker.submit()', () => expect(ctrl._SymbolChecker.submit).toHaveBeenCalled());
      it('should set data', () => expect(ctrl.data).toBe('OK'));
      it('should set spin to false', () => expect(ctrl.spin).toBe(false));
      it('should create a table', () => expect(ctrl.tableParams).toBeDefined());
    });
  });
});