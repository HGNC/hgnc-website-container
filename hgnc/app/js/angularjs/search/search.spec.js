import angular from 'angular';
import 'angular-mocks';
import 'angular-ui-bootstrap';
import StubChanges from 'angular-stub-changes';
import './../config/app.templates';
import './../components';
import './../services';

import './index.js';

const jasmine = window.jasmine;

describe('Search', () => {

  describe('search.service', () => {
    let Service, $httpBackend, $q, $http;
    beforeEach(angular.mock.module('hgnc.search'));
    beforeEach(angular.mock.inject((Search, $injector) => {
      Service = Search;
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
      it('should have a $location', () => expect(Service._$location).toBeDefined());
      it('should have a $exceptionHandler', () => expect(Service._$exceptionHandler).toBeDefined());
    });

    describe('.createURL()', () => {
      it('should exist', () => expect(Service.createURL).toBeDefined());
      it('should create a search url', () => {
        let paths = ['/all', '/genes', '/groups', '/site', '/'];
        for(let i = 0; i < paths.length; i++){
          Service._$location = {
            path:   () => paths[i],
            search: () => {
              return {query: 'BRAF'};
            }
          };
          const ajaxURL = {
            '/all': '/cgi-bin/search/all',
            '/genes': '/cgi-bin/search/gene',
            '/groups': '/cgi-bin/search/group',
            '/site': '/cgi-bin/search/site'
          };
          const expURL = paths[i] === '/' ? '/cgi-bin/search/all?query=BRAF' : `${ajaxURL[paths[i]]}?query=BRAF`;
          expect(Service.createURL()).toBe(expURL);
        }
      });
    });

    describe('.getResults()', () => {
      let geneRequestHandler, groupRequestHandler;
      beforeEach(() => {
        geneRequestHandler = $httpBackend.whenGET('/cgi-bin/search/gene?query=BRAF&rows=1');
        geneRequestHandler.respond(200, {
          documents: [{
            type: 'gene',
            display: [{
              label: 'HGNC ID',
              value: 1097
            }],

          }],
          page: 'gene',
          query: 'BRAF',
          rows_in_page: 1,
          rows: 1,
          total_pages: 1,
          num_found: 1,
          previous_page: 0,
          url: 'wibble',
          start_row: 1
        });
        groupRequestHandler = $httpBackend.whenGET('/cgi-bin/search/group?query=BRAF&rows=1');
        groupRequestHandler.respond(200, {
          documents: [{
            type: 'group',
            display: [{
              label: 'HGNC Group ID',
              value: 1097
            }],

          }],
          page: 'group',
          query: 'BRAF',
          rows_in_page: 1,
          rows: 1,
          total_pages: 1,
          num_found: 1,
          previous_page: 0,
          url: 'wibble',
          start_row: 1
        });
      });
      it('should exist', () => expect(Service.getResults).toBeDefined());
      it('should use GET and return a successful gene document', () => {
        Service.getResults('/cgi-bin/search/gene?query=BRAF&rows=1').then((res) => {
          expect(res.documents[0].type).toBe('gene');
          expect(res.documents[0].display[0].label).toBe('HGNC ID');
          expect(res.documents[0].url).toBe('/data/gene-symbol-report/#!/hgnc_id/1097');
        });
        $httpBackend.flush();
      });
      it('should use GET and return a successful gene pageData', () => {
        Service.getResults('/cgi-bin/search/gene?query=BRAF&rows=1').then((res) => {
         expect(res.pageData.page).toBe('gene');
         expect(res.pageData.query).toBe('BRAF');
         expect(res.pageData.rows_in_page).toBe(1);
         expect(res.pageData.rows).toBe(1);
         expect(res.pageData.total_pages).toBe(1);
         expect(res.pageData.num_found).toBe(1);
         expect(res.pageData.previous_page).toBe(0);
         expect(res.pageData.url).toBe('wibble');
         expect(res.pageData.start_row).toBe(1);
        });
        $httpBackend.flush();
      });

      it('should use GET and return a successful group document', () => {
        Service.getResults('/cgi-bin/search/group?query=BRAF&rows=1').then((res) => {
          expect(res.documents[0].type).toBe('group');
          expect(res.documents[0].display[0].label).toBe('HGNC Group ID');
          expect(res.documents[0].url).toBe('/data/genegroup/#!/group/1097');
        });
        $httpBackend.flush();
      });

      it('should use GET and return a successful group pageData', () => {
        Service.getResults('/cgi-bin/search/group?query=BRAF&rows=1').then((res) => {
         expect(res.pageData.page).toBe('group');
         expect(res.pageData.query).toBe('BRAF');
         expect(res.pageData.rows_in_page).toBe(1);
         expect(res.pageData.rows).toBe(1);
         expect(res.pageData.total_pages).toBe(1);
         expect(res.pageData.num_found).toBe(1);
         expect(res.pageData.previous_page).toBe(0);
         expect(res.pageData.url).toBe('wibble');
         expect(res.pageData.start_row).toBe(1);
        });
        $httpBackend.flush();
      });

      it('should throw an error if an error has returned from the service', () => {
        geneRequestHandler.respond(500, 'ERROR');
        Service.getResults('/cgi-bin/search/gene?query=BRAF&rows=1').then((res) => {
          expect(Service.getResults).toThrow();
        }).catch(() => {
          expect(Service.getResults).toThrow();
        });
        $httpBackend.flush();
      });

    });

    describe('.getMoreResults()', () => {
      let res;
      beforeEach(() => {
        spyOn(Service, 'createURL').and.returnValue('/cgi-bin/search/all?query=BRAF&rows=1');
        spyOn(Service, 'getResults');
        res = Service.getMoreResults({id: 2});
      });
      it('should exist', () => expect(Service.getMoreResults).toBeDefined());
      it('should call for a new URL', () => {
        expect(Service.createURL).toHaveBeenCalled();
      });

      it('should call for more results', () => {
        expect(Service.getResults).toHaveBeenCalledWith('/cgi-bin/search/all?query=BRAF&rows=2');
      });
    });
  });

  describe('search.config', () => {
    let $injector, $state, $rootScope;
    beforeEach(angular.mock.module('ui.router'));
    beforeEach(angular.mock.module('hgnc.search'));
    beforeEach(() => {
      angular.mock.inject((_$injector_) => {
        $injector = _$injector_;
        $state = $injector.get('$state');
        $rootScope = $injector.get('$rootScope');
      });
    });

    it('should route the index state to #!/', function() {
      expect($state.href('index')).toEqual('#!/');
    });

    it('should route the all state to #!/all', function() {
      expect($state.href('all')).toEqual('#!/all');
    });

    it('should route the group state to #!/groups', function() {
      expect($state.href('group')).toEqual('#!/groups');
    });

    it('should route the gene state to #!/genes', function() {
      expect($state.href('gene')).toEqual('#!/genes');
    });

    it('should route the site state to #!/site', function() {
      expect($state.href('site')).toEqual('#!/site');
    });
  });

  describe('search.controller', () => {
    let $componentController, $rootScope, $compile, ctrl;
    beforeEach(angular.mock.module('hgnc.services'));
    beforeEach(angular.mock.module('hgnc.search'));

    beforeEach(angular.mock.inject(($injector) => {
      $componentController = $injector.get('$componentController');
      $rootScope = $injector.get('$rootScope');
      $compile = $injector.get('$compile');

    }));

    beforeEach(() => {
      ctrl = $componentController('searchAll');
    });

    it('should exist', () => expect(ctrl).toBeDefined());

    describe('.constructor()', () => {
      it('should store $window', () => expect(ctrl._$window.constructor.name).toBe('Window'));
      it('should store Location', () => expect(ctrl._Location.constructor.name).toBe('Location'));
      it('should store Search service', () => expect(ctrl._Search.constructor.name).toBe('Search'));
      it('should store a variable called spin and set it to false', () => expect(ctrl.spin).toBe(false));
      it('should store params', () => {
        expect(ctrl.params).toBeDefined();
        expect(ctrl.params.rows).toBe(10);
        expect(ctrl.params.start).toBe(0);
      });
    });

    describe('.getResult()', () => {
      let $q, $rootScope;
      beforeEach(angular.mock.inject(($injector) => {
        $q = $injector.get('$q');
        $rootScope = $injector.get('$rootScope');
      }));

      it('should exist', () => expect(ctrl.getResult).toBeDefined());
      
      it('should call Search.getResults()', () => {
        const deferred = $q.defer();
        deferred.resolve('OK');
        spyOn(ctrl._Search, 'getResults').and.returnValue(deferred.promise);
        ctrl.getResult();
        expect(ctrl._Search.getResults).toHaveBeenCalled();
      });

      it('should set the data variable if successful', () => {
        const deferred = $q.defer();
        deferred.resolve('OK');
        spyOn(ctrl._Search, 'getResults').and.returnValue(deferred.promise);
        ctrl.getResult();
        $rootScope.$digest();
        expect(ctrl.data).toBe('OK');
      });

      it('should create an alert window if an error is returned from the service', () => {
        const deferred = $q.defer();
        deferred.reject('OUCH');
        spyOn(ctrl._Search, 'getResults').and.returnValue(deferred.promise);
        spyOn(ctrl._$window, 'alert');
        ctrl.getResult();
        $rootScope.$digest();
        expect(ctrl._Search.getResults).toHaveBeenCalled();
        expect(ctrl._$window.alert).toHaveBeenCalled();
      });
        
    });

    describe('.updateRows()', () => {
      let $q, $rootScope;
      beforeEach(angular.mock.inject(($injector) => {
        $q = $injector.get('$q');
        $rootScope = $injector.get('$rootScope');
      }));

      it('should exist', () => expect(ctrl.updateRows).toBeDefined());

      it('should call Search.getMoreResults()', () => {
        const deferred = $q.defer();
        deferred.resolve('OK');
        spyOn(ctrl._Search, 'getMoreResults').and.returnValue(deferred.promise);
        ctrl.params = {start: 1};
        ctrl.updateRows({id: '1'});
        expect(ctrl._Search.getMoreResults).toHaveBeenCalled();
      });

      it('should set the data variable if successful', () => {
        const deferred = $q.defer();
        deferred.resolve('OK');
        spyOn(ctrl._Search, 'getMoreResults').and.returnValue(deferred.promise);
        spyOn(ctrl._Location, 'changeURLParam');
        spyOn(ctrl, 'getResult');
        ctrl.params = {start: 1};
        ctrl.updateRows({id: '1'});
        $rootScope.$digest();
        expect(ctrl.data).toBe('OK');
        expect(ctrl.getResult).toHaveBeenCalled();
        expect(ctrl._Search.getMoreResults).toHaveBeenCalled();
        expect(ctrl._Location.changeURLParam).toHaveBeenCalledWith('rows', '1', false);
        expect(ctrl._Location.changeURLParam).toHaveBeenCalledWith('start', 1, false);
      });      
    });
  });

  describe('Components', () => {
    let scope, compile;
    beforeEach(angular.mock.module('templates'));
    beforeEach(angular.mock.module('hgnc.search'));
    beforeEach(angular.mock.inject(($injector) => {
      scope = $injector.get('$rootScope').$new();
      compile = $injector.get('$compile');

    }));
    
    describe('applied-facets.component', () => {
      it('should create the applied-facets.component', () => {
        const element = compile(angular.element('<applied-facets></applied-facets>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });

    describe('filter-control.component', () => {
      it('should create the filter-control.component', () => {
        const element = compile(angular.element('<filter-control></filter-control>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });

    describe('items-per-page', () => {

      describe('controller', () => {
        let $componentController, ctrl;

        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
        }));

        beforeEach(() => {
          ctrl = $componentController('itemsPerPage');
        });

        it('should exist', () => expect(ctrl).toBeDefined());
        
        describe('.contructor()', () => {
          it('should store $location', () => expect(ctrl._$location).toBeDefined());
          
          it('should have row options', () => {
            for(let i = 0; i < ctrl.rowOptions.length; i++){
              expect(ctrl.rowOptions[i].id).toMatch(/\d+/);
              expect(ctrl.rowOptions[i].name).toMatch(/\d+ items per page/);
            }
          });
          
          it('should have a default row option', () => {
            expect(ctrl.selectedRowOption.id).toMatch(/\d+/);
            expect(ctrl.selectedRowOption.name).toMatch(/\d+ items per page/);
          });
        });

        describe('.update()', () => {
          beforeEach(() => {
            ctrl.onUpdate = jasmine.createSpy('onUpdate');
            ctrl.update({id: 10, name: '10 items per page'});
          });
          it('should call onUpdate callback', () => {
            expect(ctrl.onUpdate).toHaveBeenCalled();
          });
        });

      });

      describe('component', () => {
        it('should create the items-per-page.component', () => {
          const element = compile(angular.element('<items-per-page></items-per-page>'))(scope);
          scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });
    
    describe('locus-group-facets.component', () => {
      it('should create the locus-group-facets.component', () => {
        const element = compile(angular.element('<locus-group-facets></locus-group-facets>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
    
    describe('not-found.component', () => {
      it('should create the not-found.component', () => {
        const element = compile(angular.element('<not-found></not-found>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
    
    describe('page-facets.component', () => {
      it('should create the page-facets.component', () => {
        const element = compile(angular.element('<page-facets></page-facets>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
    
    describe('paginator', () => {
      describe('controller', () => {
        let $componentController, ctrl;

        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
        }));

        beforeEach(() => {
          ctrl = $componentController('searchPaginator');
        });

        it('should exist', () => expect(ctrl).toBeDefined());

        describe('.constructor()', () => {
          it('should store $window', () => expect(ctrl._$window.constructor.name).toBe('Window'));
          it('should store $location', () => expect(ctrl._$location).toBeDefined());
        });

        describe('.skipToPage()', () => {
          let e;
          beforeEach(() => {
            spyOn(ctrl._$location, 'url');
            spyOn(ctrl._$window, 'alert');
            ctrl.pageData = {
              page: 1,
              total_pages: 1,
              rows: 1,
              query: 'BRAF',
              url: '/tools/search/#!/all',
              filter: ''
            };
            e = {keyCode: 13};
          });
          it('should exist', () => expect(ctrl.skipToPage).toBeDefined());
          it('should go to url if all good - no filter', () => {
            ctrl.skipToPage(e);
            expect(ctrl._$location.url).toHaveBeenCalledWith('/tools/search/#!/all?query=BRAF&start=0&rows=1');
          });
          it('should go to url if all good - filter', () => {
            ctrl.pageData.filter = 'locus_group:"Protein-coding gene"';
            ctrl.skipToPage(e);
            expect(ctrl._$location.url).toHaveBeenCalledWith('/tools/search/#!/all?query=BRAF&start=0&rows=1&filter=locus_group:"Protein-coding gene"');
          });
          it('should alert if page is less than 1', () => {
            ctrl.pageData.page = 0;
            ctrl.skipToPage(e);
            expect(ctrl._$window.alert).toHaveBeenCalled();
          });
          it('should alert if page is NaN', () => {
            ctrl.pageData.page = 'HELLO';
            ctrl.skipToPage(e);
            expect(ctrl._$window.alert).toHaveBeenCalled();
          });
          it('should alert if page > total_pages', () => {
            ctrl.pageData.page = 2;
            ctrl.pageData.total_page = 1;
            ctrl.skipToPage(e);
            expect(ctrl._$window.alert).toHaveBeenCalled();
          });
        });
      });

      describe('component', () => {
        it('should create the paginator.component', () => {
          const element = compile(angular.element('<search-paginator></search-paginators>'))(scope);
          scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });
    
    describe('results.component', () => {
      it('should create the results.component', () => {
        const element = compile(angular.element('<search-results documents="documents"></search-results>'))(scope);
        scope.documents = {
          type: 'gene'
        };
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });

    describe('search.components', () => {
      
      beforeEach(angular.mock.inject(($httpBackend) => {
        $httpBackend.whenGET('/cgi-bin/search/all').respond(200, {});
      }));

      it('should create the search-all.component', () => {
        const element = compile(angular.element('<search-all></search-all>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
      
      it('should create the search-group.component', () => {
        const element = compile(angular.element('<search-group></search-group>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
      
      it('should create the search-gene.component', () => {
        const element = compile(angular.element('<search-gene></search-gene>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });

      it('should create the search-site.component', () => {
        const element = compile(angular.element('<search-site></search-site>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
  });

});