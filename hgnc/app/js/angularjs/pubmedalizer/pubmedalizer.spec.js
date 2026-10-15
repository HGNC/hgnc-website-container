import angular from 'angular';
import 'angular-mocks';
import 'angular-ui-bootstrap';
import './../config/app.templates';
import './../components';

import './index.js';
const jasmine = window.jasmine;
describe('Pubmedalizer', () => {
  describe('pubmedalizer.service', () => {
    let Service, $httpBackend, $q, $http, $sce, $exceptionHandler;
    beforeEach(angular.mock.module('hgnc.pubmedalizer'));
    beforeEach(angular.mock.inject((EuropePMC, $injector) => {
      Service = EuropePMC;
      $httpBackend = $injector.get('$httpBackend');
      $q = $injector.get('$q');
      $http = $injector.get('$http');
      $exceptionHandler = $injector.get('$exceptionHandler');
      $sce = $injector.get('$sce');
    }));

    afterEach(() => {
      $httpBackend.verifyNoOutstandingRequest();
      $httpBackend.verifyNoOutstandingExpectation();
    });

    it('should exist', () => expect(Service).toBeDefined());

    describe('.constructor()', () => {
      it('should have a $q', () => expect(Service._$q).toBeDefined());
      it('should have a $http', () => expect(Service._$http).toBeDefined());
      it('should have a $sce', () => expect(Service._$sce).toBeDefined());
      it('should have a $exceptionHandler', () => expect(Service._$exceptionHandler).toBeDefined());
    });

    describe('.getReference()', () => {
      let requestHandler, pmids, fakeJSONP, expResult;
      beforeEach(() => {
        pmids = '1565476, 2284096',
        requestHandler = $httpBackend.whenGET(
          'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=ext_id:1565476 OR ext_id:2284096&resulttype=core&format=json'
        );
        fakeJSONP = {
          resultList: {
            result: [{
              abstractText: "Lorum Ipsum",
              authorList: {
                author: [{
                  fullName: 'Lorum Ipsum',
                  initials: 'L',
                  lastName: 'Ipsum'
                }]
              },
              authorString:"Ipsum L.",
              journalInfo: {
                dateOfPublication: "1992 Apr",
                journal: {
                  isoabbreviation: "Oncogene",
                },
                volume: "7",
                issue: "4"  
              },
              pageInfo:"795-799",
              pmid:"1565476",
              title:"The Lorum and Ipsum show"
            }]
          }
        };
        expResult = [{
          pmid: 'PMID: 1565476',
          pmidInt: '1565476',
          title: 'The Lorum and Ipsum show',
          authorString: 'Ipsum L.',
          firstAuthor: 'Lorum Ipsum',
          journal: 'Oncogene 1992 Apr;7(4)795-799',
          abstractText: 'Abstract: Lorum Ipsum'
        }];
      });
      it('should get info from EuropePMC', () => {
        requestHandler.respond(200, fakeJSONP);
        Service.getReference(pmids).then((res) => {
          expect(res.map((ref) => Object.assign({}, ref, {title: $sce.valueOf(ref.title)}))).toEqual(expResult);
        });
        $httpBackend.flush();
      });
      it('should throw an error if there is a problem with Europe PMC', () => {
        expect(Service.getReference).toThrowError('pmids is undefined');
      });
    });

  });

  describe('pubmedalizer.component', () => {
    beforeEach(angular.mock.module('templates'));
    beforeEach(angular.mock.module('hgnc.pubmedalizer'));
    describe('controller', () => {
      let $componentController, $rootScope, $compile, $q, ctrl;
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
        $compile = $injector.get('$compile');
        $q = $injector.get('$q');
      }));

      beforeEach(() => {
        ctrl = $componentController('pubmedalizer');
      });

      it('should exists', () => expect(ctrl).toBeDefined());
      describe('.constructor()',() => {
        it('should have a Europe PMC service', () => expect(ctrl._EuropePMC.constructor.name).toBe('EuropePMC'));
        it('should have a spinner container style object', () => expect(ctrl.spinnerContainerStyle).toEqual({
          position: 'relative',
          margin: 'auto',
          width: '100%',
          height: '150px'
        }));
        it('should have a boolean called loading, set to true', () => expect(ctrl.loading).toBe(true));
        it('should call .getReferences()', () => {
          spyOn(ctrl, 'getReferences');
          ctrl.$onChanges();
          expect(ctrl.getReferences).toHaveBeenCalled();
        });
      });
      describe('.getReferences()', () => {
        beforeEach(() => {
          const deferred = $q.defer();
          spyOn(ctrl._EuropePMC, 'getReference').and.returnValue(deferred.promise);
          ctrl.pubmedIds = '1565476';
          deferred.resolve([{
            wibble: 'wobble'
          }]);
        });
        it('should call EuropePMC.getReference()', () => {
          ctrl.getReferences();
          $rootScope.$apply();
          expect(ctrl._EuropePMC.getReference).toHaveBeenCalled();
          expect(ctrl.loading).toBe(false);
          expect(ctrl.data[0].showLess).toBe(true);
        });
      });

      describe('.toggleView()', () => {
        it('should toggle showLess in the provided object', () => {
          const testObj = {showLess: false};
          ctrl.toggleView(testObj);
          expect(testObj.showLess).toBe(true);
          ctrl.toggleView(testObj);
          expect(testObj.showLess).toBe(false);
        });
      });
    });
    describe('component', () => {
      let scope, compile;
      beforeEach(angular.mock.inject(($injector) => {
        scope = $injector.get('$rootScope').$new();
        compile = $injector.get('$compile');
      }));

      it('should create the component', () => {
        const element = compile(angular.element('<pubmedalizer></pubmedalizer>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
  });
});