import angular from 'angular';
import 'angular-mocks';
import 'angular-ui-bootstrap';
import './../config/app.templates';
import './../components';

import './index.js';
const jasmine = window.jasmine;
describe('Pubmedalizer', () => {
  describe('pubmedalizer.service', () => {
    let Service, $httpBackend, $q, $http, $sce, $exceptionHandler, $rootScope;
    beforeEach(angular.mock.module('hgnc.pubmedalizer'));
    beforeEach(angular.mock.module(($exceptionHandlerProvider) => {
      $exceptionHandlerProvider.mode('log');
    }));
    // Spy on the handler so spec E1 rows can count deliberate-abort
    // suppression without depending on ngMock's log-mode internals.
    beforeEach(angular.mock.module(($provide) => {
      $provide.decorator('$exceptionHandler', () => jasmine.createSpy('$exceptionHandler'));
    }));
    beforeEach(angular.mock.inject((EuropePMC, $injector) => {
      Service = EuropePMC;
      $httpBackend = $injector.get('$httpBackend');
      $q = $injector.get('$q');
      $http = $injector.get('$http');
      $exceptionHandler = $injector.get('$exceptionHandler');
      $sce = $injector.get('$sce');
      $rootScope = $injector.get('$rootScope');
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
      it('should have a $sanitize (spec E1)', () => expect(Service._$sanitize).toBeDefined());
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
      it('should sanitize hostile markup out of the title before trusting it (spec E1)', () => {
        fakeJSONP.resultList.result[0].title = 'Legit title <img src=x onerror=alert(1)> <script>evil()</script>';
        requestHandler.respond(200, fakeJSONP);
        let res;
        Service.getReference(pmids).then((data) => { res = data; });
        $httpBackend.flush();
        const title = $sce.valueOf(res[0].title);
        expect(title).toContain('Legit title');
        expect(title).not.toContain('onerror');
        expect(title).not.toContain('<script');
        expect(title).not.toContain('evil()');
      });
      it('should reject instead of swallowing it when the EuropePMC request fails', () => {
        requestHandler.respond(500, 'server error');
        let rejection;
        Service.getReference(pmids).catch((error) => { rejection = error; });
        $httpBackend.flush();
        expect(rejection).toBeDefined();
      });

      it('should report a genuine EuropePMC failure to $exceptionHandler (spec E1)', () => {
        requestHandler.respond(500, 'server error');
        Service.getReference(pmids).catch(() => {});
        $httpBackend.flush();
        expect($exceptionHandler).toHaveBeenCalledTimes(1);
      });

      it('should accept a canceller promise and abort without reporting a deliberate cancellation (spec E1)', () => {
        const canceller = $q.defer();
        requestHandler.respond(500, 'server error');
        let rejection;
        Service.getReference(pmids, canceller.promise).catch((error) => { rejection = error; });
        canceller.resolve();
        // Resolving the canceller aborts the request (ngMock models the
        // $http timeout-promise abort as a -1 status) — nothing left to flush.
        $rootScope.$apply();
        expect(rejection).toBeDefined();
        expect($exceptionHandler).not.toHaveBeenCalled();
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
      let $componentController, $rootScope, $compile, $q, $timeout, ctrl;
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
        $compile = $injector.get('$compile');
        $q = $injector.get('$q');
        $timeout = $injector.get('$timeout');
      }));

      beforeEach(() => {
        ctrl = $componentController('pubmedalizer');
      });

      it('should exists', () => expect(ctrl).toBeDefined());
      describe('.constructor()',() => {
        it('should have a Europe PMC service', () => expect(ctrl._EuropePMC.constructor.name).toBe('EuropePMC'));
        // Superseded pin of record (spec E1): the 150px spinner-container
        // style was replaced by the inline .pubmed-loading hint.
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
      describe('.getReferences() failure fallback', () => {
        let deferred;
        beforeEach(() => {
          deferred = $q.defer();
          spyOn(ctrl._EuropePMC, 'getReference').and.returnValue(deferred.promise);
          ctrl.pubmedIds = '1565476, 2284096';
        });

        it('should stop the spinner and show plain PMIDs when EuropePMC rejects', () => {
          ctrl.getReferences();
          deferred.reject(new Error('EuropePMC unavailable'));
          $rootScope.$apply();
          expect(ctrl.loading).toBe(false);
          expect(ctrl.data).toEqual([
            jasmine.objectContaining({pmid: 'PMID: 1565476', pmidInt: '1565476', fallback: true, showLess: true}),
            jasmine.objectContaining({pmid: 'PMID: 2284096', pmidInt: '2284096', fallback: true, showLess: true})
          ]);
        });

        it('should stop the spinner and show plain PMIDs when EuropePMC returns no data', () => {
          ctrl.getReferences();
          deferred.resolve(undefined);
          $rootScope.$apply();
          expect(ctrl.loading).toBe(false);
          expect(ctrl.data.length).toBe(2);
          expect(ctrl.data[0].pmidInt).toBe('1565476');
          expect(ctrl.data[0].fallback).toBe(true);
        });
      });

      describe('.getReferences() progressive fallback (spec E1)', () => {
        let deferred;
        beforeEach(() => {
          deferred = $q.defer();
          spyOn(ctrl._EuropePMC, 'getReference').and.returnValue(deferred.promise);
          ctrl.pubmedIds = '1565476, 2284096';
        });

        it('should render the plain PMID fallback immediately, before Europe PMC resolves', () => {
          ctrl.getReferences();
          $rootScope.$apply();
          expect(ctrl.loading).toBe(true);
          expect(ctrl.data).toEqual([
            jasmine.objectContaining({pmid: 'PMID: 1565476', pmidInt: '1565476', fallback: true, showLess: true}),
            jasmine.objectContaining({pmid: 'PMID: 2284096', pmidInt: '2284096', fallback: true, showLess: true})
          ]);
        });

        it('should swap the fallback for enriched references when Europe PMC resolves', () => {
          ctrl.getReferences();
          deferred.resolve([{pmid: 'PMID: 1565476', title: 'The Lorum and Ipsum show'}]);
          $rootScope.$apply();
          expect(ctrl.loading).toBe(false);
          expect(ctrl.data.length).toBe(1);
          expect(ctrl.data[0].title).toBe('The Lorum and Ipsum show');
          expect(ctrl.data[0].showLess).toBe(true);
          expect(ctrl.data[0].fallback).toBeFalsy();
        });

        it('should ignore a stale response after pubmedIds changes', () => {
          ctrl.getReferences();
          const stale = deferred;
          const fresh = $q.defer();
          ctrl._EuropePMC.getReference.and.returnValue(fresh.promise);
          ctrl.pubmedIds = '1565476';
          ctrl.getReferences();
          stale.resolve([{pmid: 'PMID: 2284096', title: 'STALE'}]);
          $rootScope.$apply();
          expect(ctrl.data.length).toBe(1);
          expect(ctrl.data[0].pmidInt).toBe('1565476');
          expect(ctrl.data[0].fallback).toBe(true);
        });

        it('should give up on enrichment after the deadline and ignore a late response', () => {
          ctrl.getReferences();
          $timeout.flush(8001);
          expect(ctrl.loading).toBe(false);
          expect(ctrl.data[0].fallback).toBe(true);
          deferred.resolve([{pmid: 'PMID: 1565476', title: 'LATE'}]);
          $rootScope.$apply();
          expect(ctrl.data[0].fallback).toBe(true);
        });

        it('should pass a canceller promise to EuropePMC.getReference for the deadline abort', () => {
          ctrl.getReferences();
          const canceller = ctrl._EuropePMC.getReference.calls.argsFor(0)[1];
          expect(canceller).toBeDefined();
          expect(typeof canceller.then).toBe('function');
        });
      });

      describe('$onDestroy() (spec E1)', () => {
        it('should cancel the pending enrichment deadline timer and not throw', () => {
          const deferred = $q.defer();
          spyOn(ctrl._EuropePMC, 'getReference').and.returnValue(deferred.promise);
          ctrl.pubmedIds = '1565476';
          ctrl.getReferences();
          expect(() => ctrl.$onDestroy()).not.toThrow();
          expect(() => $timeout.verifyNoPendingTasks()).not.toThrow();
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
      it('should render the fallback PMID links immediately with a visible loading hint (spec E1)', () => {
        let EuropePMC, $q;
        angular.mock.inject(($injector) => {
          EuropePMC = $injector.get('EuropePMC');
          $q = $injector.get('$q');
        });
        const deferred = $q.defer();
        spyOn(EuropePMC, 'getReference').and.returnValue(deferred.promise);
        scope.pmidString = '1565476, 2284096';
        const element = compile(angular.element('<pubmedalizer pubmed-ids="pmidString"></pubmedalizer>'))(scope);
        scope.$digest();
        expect(angular.element(element[0].querySelector('.pubmed-loading')).hasClass('ng-hide')).toBe(false);
        expect(element[0].querySelectorAll('.links').length).toBe(2);
        expect(element[0].querySelector('.links a[href="https://europepmc.org/abstract/MED/1565476"]')).not.toBeNull();
      });

      it('should hide the loading hint and keep plain PMID links when EuropePMC fails (spec E1)', () => {
        let EuropePMC, $q;
        angular.mock.inject(($injector) => {
          EuropePMC = $injector.get('EuropePMC');
          $q = $injector.get('$q');
        });
        const deferred = $q.defer();
        spyOn(EuropePMC, 'getReference').and.returnValue(deferred.promise);
        scope.pmidString = '1565476, 2284096';
        const element = compile(angular.element('<pubmedalizer pubmed-ids="pmidString"></pubmedalizer>'))(scope);
        scope.$digest();
        deferred.reject(new Error('EuropePMC unavailable'));
        scope.$digest();
        expect(angular.element(element[0].querySelector('.pubmed-loading')).hasClass('ng-hide')).toBe(true);
        expect(element[0].querySelectorAll('.links').length).toBe(2);
        expect(element[0].querySelector('.links a[href="https://europepmc.org/abstract/MED/1565476"]')).not.toBeNull();
        expect(element[0].querySelector('.links a[href="https://www.ncbi.nlm.nih.gov/pubmed/2284096"]')).not.toBeNull();
      });
    });
  });
});