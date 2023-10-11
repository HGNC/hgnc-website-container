import angular from 'angular';
import 'angular-mocks';
import '@uirouter/angularjs';
import 'angular-ui-bootstrap';
import StubChanges from 'angular-stub-changes';
import './../config/app.templates';
import 'ng-table';
import 'ng-table-export';
import './../components';
import Genegroup from './genegroup.service';
import ggConfig from './genegroup.config';
import GGError from './error/error.component';
import GGIndex from './gg-index/index.component';
import GGReport from './report/report.component';
import GenesInBranch from './report/genes-in-branch/genes-in-branch.component';
import GenesInNode from './report/genes-in-node/genes-in-node.component';
import Hag from './report/hag/hag.component';
import PfamDomDraw from './report/pfam-dom-draw/pfam-dom-draw.component';

const jasmine = window.jasmine;

describe('Genegroup', () => {
  describe('.service', () => {
    let Service, $httpBackend, $q, $http;

    beforeEach(() => {
      angular.module('hgnc.genegroup', []);
      
      angular.module('hgnc.genegroup').service('Genegroup', Genegroup);
    });

    beforeEach(angular.mock.module('hgnc.genegroup'));

    beforeEach(angular.mock.inject((Genegroup, $injector) => {
      Service = Genegroup;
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

    describe('.getGroup()', () => {
      it('should exist', () => expect(Service.getGroup).toBeDefined());
      it('should call GET', () => {
        const requestHandler = $httpBackend.whenGET('/cgi-bin/genegroup/group?id=594').respond(200, 'OK');
        Service.getGroup('594');
        $httpBackend.flush();
      });
    });

    describe('.getConnections()', () => {
      it('should exist', () => expect(Service.getConnections).toBeDefined());
      it('should call GET', () => {
        const requestHandler = $httpBackend.whenGET('/cgi-bin/genegroup/connections?id=594').respond(200, 'OK');
        Service.getConnections('594');
        $httpBackend.flush();
      });  
    });

    describe('.getGroupIndex()', () => {
      it('should exist', () => expect(Service.getGroupIndex).toBeDefined());
      it('should call GET', () => {
        const requestHandler = $httpBackend.whenGET('/cgi-bin/genegroup/index').respond(200, 'OK');
        Service.getGroupIndex();
        $httpBackend.flush();
      });  
    });

    describe('.getLocusTypeStats()', () => {
      it('should exist', () => expect(Service.getLocusTypeStats).toBeDefined());
      it('should call GET', () => {
        const requestHandler = $httpBackend.whenGET('/cgi-bin/genegroup/locus-type-stats?id=594').respond(200, 'OK');
        Service.getLocusTypeStats('594');
        $httpBackend.flush();
      });  
    });

    describe('.getRecursiveLocusTypeStats()', () => {
      it('should exist', () => expect(Service.getRecursiveLocusTypeStats).toBeDefined());
      it('should call GET', () => {
        const requestHandler = $httpBackend.whenGET('/cgi-bin/genegroup/locus-type-stats?id=594&recursive=true').respond(200, 'OK');
        Service.getRecursiveLocusTypeStats('594');
        $httpBackend.flush();
      });  
    });

    describe('.getGenesRecursively()', () => {
      it('should exist', () => expect(Service.getGenesRecursively).toBeDefined());
      it('should call GET', () => {
        const requestHandler = $httpBackend.whenGET('/cgi-bin/genegroup/all-genes-under-hierarchy?id=594').respond(200, 'OK');
        Service.getGenesRecursively('594');
        $httpBackend.flush();
      });  
    });
  });

  describe('.config', () => {
    let $injector, $state, $rootScope, Service;
    beforeEach(() => {
      angular.module('hgnc.genegroup', []);
      angular.module('hgnc.genegroup').service('Genegroup', Genegroup);
      angular.module('hgnc.genegroup').config(ggConfig);
    });

    beforeEach(angular.mock.module('ui.router'));
    beforeEach(angular.mock.module('hgnc.genegroup'));
    beforeEach(() => {
      angular.mock.inject((_$injector_) => {
        $injector = _$injector_;
        $state = $injector.get('$state');
        $rootScope = $injector.get('$rootScope');
        Service = $injector.get('Genegroup');
      });
    });

    it('should route the root state to #!/', function() {
      expect($state.href('root')).toEqual('#!/');
    });

    it('should route the error state to #!/error/', function() {
      expect($state.href('error', { error: null })).toEqual('#!/error/');
    });

    it('should route the report state to #!/group/:ID', function() {
      expect($state.href('report', { groupId: 594 })).toEqual('#!/group/594');
    });

    it('should resolve response when state = root', () => {
      Service.getGroupIndex = jasmine.createSpy('getGroupIndex').and.returnValue('OK');
      $state.go('root');
      $rootScope.$digest();
      expect($state.current.name).toBe('root');
      // Call invoke to inject dependencies and run function
      expect($state.current.resolve.response(Service)).toBe('OK');
    });

    it('should resolve response when state = report', () => {
      Service.getGroup = jasmine.createSpy('getGroup').and.returnValue('OK');
      $state.go('report', {groupId: 594});
      $rootScope.$digest();
      const $transition$ = {params: () => {return {groupId: 594}}};
      expect($state.current.name).toBe('report');
      // Call invoke to inject dependencies and run function
      expect($state.current.resolve.response($transition$, Service)).toBe('OK');
    });

  });

  describe('.error.component', () => {
    
    beforeEach(() => {
      angular.module('hgnc.genegroup', []);

      angular.module('hgnc.genegroup').component('ggError', GGError);
    });
    beforeEach(angular.mock.module('templates'));
    beforeEach(angular.mock.module('ui.router'));
    beforeEach(angular.mock.module('hgnc.genegroup'));
    
    describe('controller', () => {
      let $componentController, $rootScope, $window, ctrl;
      
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
        $window = $injector.get('$window');
      }));

      beforeEach(() => {
        ctrl = $componentController('ggError');
        ctrl.$transition$ = {to: () => {return {data: {error: 'TEST'}}}};
      });

      it('should exist', () => expect(ctrl).toBeDefined());

      it('should have the parameters set', () => {
        ctrl.$onInit();
        expect(ctrl.error).toBe('TEST');
        expect(ctrl.title).toBe('Gene group error');
        expect($window.document.title).toBe('Gene group index | HUGO Gene Nomenclature Committee');
      });

    });

    describe('component', () => {
      let scope, compile;
      beforeEach(angular.mock.inject(($injector) => {
        scope = $injector.get('$rootScope').$new();
        compile = $injector.get('$compile');
        
      }));
      it('should become an error page', () => {
        const element = compile(angular.element('<gg-error></gg-error>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });

  });

  describe('.index.component', () => {
    beforeEach(() => {
      angular.module('hgnc.genegroup', []);
      angular.module('hgnc.genegroup').component('ggIndex', GGIndex);
    });
    beforeEach(angular.mock.module('templates'));
    beforeEach(angular.mock.module('ui.router'));
    beforeEach(angular.mock.module('ngTable'));
    beforeEach(angular.mock.module('ngTableExport'));
    beforeEach(angular.mock.module('hgnc.genegroup'));
    describe('controller', () => {
      let $componentController, $rootScope;
      
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
      }));

      it('should exist', () => {
        const ctrl = $componentController('ggIndex', null, {response: {
          data: [{
            groupID: '46',
            groupName: '1-acylglycerol-3-phosphate O-acyltransferases',
            rootSymbol: 'AGPAT'
          },{
            groupID: '1301',
            groupName: '5FMC ribosome biogenesis complex',
            rootSymbol: ''
          },{
            groupID: '171',
            groupName: '5-hydroxytryptamine receptors',
            rootSymbol: 'HTR'
          },{
            groupID: '170',
            groupName: '5-hydroxytryptamine receptors, G protein-coupled',
            rootSymbol: ''
          },{
            groupID: '172',
            groupName: '5-hydroxytryptamine receptors, ionotropic',
            rootSymbol: ''
          }],
          status: 200
        }});
        expect(ctrl).toBeDefined();
      });

      it('should throw if no response', () => {
        const ctrl = $componentController('ggIndex');
        expect(ctrl.$onInit).toThrow();
      });

      it('should create a table if results are present', () => {
        const ctrl = $componentController('ggIndex', null, {response: {
          data: [{
            groupID: '46',
            groupName: '1-acylglycerol-3-phosphate O-acyltransferases',
            rootSymbol: 'AGPAT'
          },{
            groupID: '1301',
            groupName: '5FMC ribosome biogenesis complex',
            rootSymbol: ''
          },{
            groupID: '171',
            groupName: '5-hydroxytryptamine receptors',
            rootSymbol: 'HTR'
          },{
            groupID: '170',
            groupName: '5-hydroxytryptamine receptors, G protein-coupled',
            rootSymbol: ''
          },{
            groupID: '172',
            groupName: '5-hydroxytryptamine receptors, ionotropic',
            rootSymbol: ''
          }],
          status: 200
        }});
        ctrl.$onInit();
        expect(ctrl.tableParams).toBeDefined();
      });

      it('should create a message if results are empty', () => {
        const ctrl = $componentController('ggIndex', null, {response: {
          status: 204
        }});
        ctrl.$onInit();
        expect(ctrl.message).toBeDefined();
      });

      it('should throw if http status is not 200 or 204', () => {
        const ctrl = $componentController('ggIndex', null, {response: {
          status: 500
        }});
        expect(ctrl.$onInit).toThrow();
      });

    });
    describe('component', () => {
      let scope, compile;
      beforeEach(angular.mock.inject(($injector) => {
        scope = $injector.get('$rootScope').$new();
        compile = $injector.get('$compile');
        
      }));
      it('should become an index page', () => {
        const element = compile(angular.element('<gg-index></gg-index>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
  });

  describe('Report', () => {
    describe('report.component', () => {
      beforeEach(() => {
        angular.module('hgnc.genegroup', []);
        angular.module('hgnc.genegroup').component('ggReport', GGReport);
      });
      beforeEach(angular.mock.module('templates'));
      beforeEach(angular.mock.module('ui.bootstrap'));
      beforeEach(angular.mock.module('hgnc.components'));
      beforeEach(angular.mock.module('hgnc.genegroup'));
      
      describe('controller', () => {
        let $componentController, $rootScope, ctrl;
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
        }));

        beforeEach(() => {
          ctrl = $componentController('ggReport', null, {
            response: {
              data: {
                aliases: '"LPAAT", "lysophosphatidic acid acyltransferases"',
                groupID: '46',
                groupName: '1-acylglycerol-3-phosphate O-acyltransferases',
                subGroups: [{
                  groupID: '1',
                  groupName: 'Wibble',
                  rootSymbol: 'WBL1'
                }],
                genes: [{
                  approvedName: '',
                  approvedSymbol: '',
                  chromosome: '',
                  commonRootSymbol: [
                    'AGPAT'
                  ],
                  customSort: 'AGPAT1',
                  ensemblGeneID: 'ENSG00000204310',
                  groupID: '46',
                  groupName: '1-acylglycerol-3-phosphate O-acyltransferases',
                  hgncID: '324',
                  highlight: true,
                  locusType: 'gene with protein product',
                  ncbiGeneID: '10554',
                  previousSymbols: [],
                  status: 'Approved',
                  synonyms: [{
                    symbol: 'LPAAT-alpha'
                  }],
                  vegaGeneID: 'OTTHUMG00000031210'
                }],
                rootSymbol: 'AGPAT'
              },
              status: 200,
              statusText: 'OK'
            }
          });
        });

        it('should exists', () => expect(ctrl).toBeDefined());

        describe('constructor()', () => {
          it('should have a $window', () => expect(ctrl._$window).toBeDefined());
          it('should have a $exceptionHandler', () => expect(ctrl._$exceptionHandler).toBeDefined());
          it('should have a HelpModal', () => expect(ctrl._HelpModal).toBeDefined());
          it('should have a response', () => expect(ctrl.response).toBeDefined());
        });
        
        describe('openHelp', () => {
          it('should exist', () => expect(ctrl.openHelp).toBeDefined());
          it('should call open() on HelpModal', () => {
            spyOn(ctrl._HelpModal, 'open');
            ctrl.openHelp({});
            expect(ctrl._HelpModal.open).toHaveBeenCalled();
          });
        });

        describe('setGroup()', () => {
          it('should exist', () => expect(ctrl.setGroup).toBeDefined());
          it('should throw if no response', () => {
            ctrl.response = undefined;
            expect(ctrl.$onInit).toThrow();
          });
          it('should set .group', () => {
            ctrl.setGroup();
            expect(ctrl.group).toBeDefined();
          });
          it('should set .subHalf if subGroup present', () => {
            ctrl.setGroup();
            expect(ctrl.subHalf).toBeDefined();
          });
          it('should set .subHalf if subGroup present', () => {
            ctrl.setGroup();
            expect(ctrl.subHalf).toBeDefined();
          });
          it('should set the window title if all is well', () => {
            ctrl.setGroup();
            expect(ctrl._$window.document.title).toBe('1-acylglycerol-3-phosphate O-acyltransferases | HUGO Gene Nomenclature Committee');
          });
          it('should set .groupMessage if no results', () => {
            ctrl.response = {
              data: {},
              status: 204,
              statusText: 'OK'
            };
            ctrl.setGroup();
            expect(ctrl.groupMessage).toBeDefined();
          });
          it('should throw if response status is not 204 or 200', () => {
            ctrl.response = {
              data: {},
              status: 500,
              statusText: 'ERROR'
            };
            expect(ctrl.setGroup).toThrow();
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
          const element = compile(angular.element('<gg-report></gg-report>'))(scope);
          scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });

    });

    describe('genes-in-branch.component', () => {
      beforeEach(() => {
        angular.module('hgnc.genegroup', []);
        angular.module('hgnc.genegroup').service('Genegroup', Genegroup);
        angular.module('hgnc.genegroup').component('genesInBranch', GenesInBranch);
      });
      beforeEach(angular.mock.module('templates'));
      beforeEach(angular.mock.module('ui.bootstrap'));
      beforeEach(angular.mock.module('ngTable'));
      beforeEach(angular.mock.module('ngTableExport'));
      beforeEach(angular.mock.module('hgnc.components'));
      beforeEach(angular.mock.module('hgnc.genegroup'));
      describe('controller', () => {
        let $componentController, $rootScope, $q, ctrl;
      
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
          $q = $injector.get('$q');
        }));

        beforeEach(() => {
          ctrl = $componentController('genesInBranch', null, {
            group: 139,
            count: 1408
          });

        });

        it('should exist', () => expect(ctrl).toBeDefined());

        describe('.constructor()', () => {
          let $httpBackend, statsResponseHandler, genesResponseHandler, changes;
          beforeEach(angular.mock.inject(($injector) => {
            $httpBackend = $injector.get('$httpBackend');
          }));
          beforeEach(() => {
            genesResponseHandler = $httpBackend.whenGET('/cgi-bin/genegroup/all-genes-under-hierarchy?id=139').respond(204);
            statsResponseHandler = $httpBackend.whenGET('/cgi-bin/genegroup/locus-type-stats?id=139&recursive=true').respond(204);
            spyOn(ctrl._Genegroup, 'getGenesRecursively').and.callThrough();
            changes = new StubChanges().addInitialChange('group', 139).build();
          });
          it('should have a ._Modal', () => expect(ctrl._Modal).toBeDefined());
          it('should have .showTable set to false', () => expect(ctrl.showTable).toBe(false));
          it('should call .onChanges (status 204)', () => {
            ctrl.$onChanges(changes);
            $httpBackend.flush();
            expect(ctrl._Genegroup.getGenesRecursively).toHaveBeenCalled();
            expect(ctrl.genesR).not.toBeDefined();
            expect(ctrl.genesRMessage).toBe('Group recursive genes not found');
            expect(ctrl.message).toBe('Group stats not found');
            expect(ctrl.tableParams).not.toBeDefined();
          });
          it('should call .onChanges (status 500)', () => {
            genesResponseHandler.respond(500);
            statsResponseHandler.respond(500);
            ctrl.$onChanges(changes);
            expect($httpBackend.flush).toThrow();
            expect(ctrl._Genegroup.getGenesRecursively).toHaveBeenCalled();
            expect(ctrl.genesR).not.toBeDefined();
            expect(ctrl.tableParams).not.toBeDefined();
          });
          it('should call .onChanges (status 200)', () => {
            genesResponseHandler.respond(200, [{
              approvedName: '',
              approvedSymbol: '',
              chromosome: '',
              commonRootSymbol: [
                'AGPAT'
              ],
              customSort: 'AGPAT1',
              ensemblGeneID: 'ENSG00000204310',
              groupID: '46',
              groupName: '1-acylglycerol-3-phosphate O-acyltransferases',
              hgncID: '324',
              highlight: true,
              locusType: 'gene with protein product',
              ncbiGeneID: '10554',
              previousSymbols: [],
              status: 'Approved',
              synonyms: [{
                symbol: 'LPAAT-alpha'
              }],
              vegaGeneID: 'OTTHUMG00000031210'
            }]);
            statsResponseHandler.respond(200, {
              locusTypes: [{
                locusType: 'wibble',
                count: 1
              }],
              total: 1
            });
            ctrl.$onChanges(changes);
            $httpBackend.flush();
            expect(ctrl._Genegroup.getGenesRecursively).toHaveBeenCalled();
            expect(ctrl.genesR).toBeDefined();
            expect(ctrl.stats).toBeDefined();
            expect(ctrl.tableParams).toBeDefined();
          });
        });

        describe('.toggleTable()', () => {
          it('should exist', () => expect(ctrl.toggleTable).toBeDefined());
          it('should change .showTable to true if = false',() => {
            ctrl.showTable = false;
            ctrl.toggleTable();
            expect(ctrl.showTable).toBe(true);
          });
          it('should change .showTable to false if = true',() => {
            ctrl.showTable = true;
            ctrl.toggleTable();
            expect(ctrl.showTable).toBe(false);
          });
        });

        describe('.showStats()', () => {
          beforeEach(() => {
            spyOn(ctrl._Modal, 'open');
          });
          it('should exist', () => expect(ctrl.showStats).toBeDefined());
          it('should call _Modal.open()', () => {
            ctrl.showStats();
            expect(ctrl._Modal.open).toHaveBeenCalled();
          });
        });

      });
      describe('component', () => {
        let scope, compile, element;
        beforeEach(angular.mock.inject((_$rootScope_, _$compile_, $httpBackend) => {
          scope = _$rootScope_.$new();
          compile = _$compile_;
          $httpBackend.whenGET('/cgi-bin/genegroup/all-genes-under-hierarchy?id=2').respond(200, {
            status: 204
          });
          $httpBackend.whenGET('/cgi-bin/genegroup/locus-type-stats?id=2&recursive=true').respond(200, {
            status: 204
          });
          element = compile(angular.element('<genes-in-branch data-count="count" data-group="id"></genes-in-branch>'))(scope);
        }));
        
        it('should create the component', () => {
          scope.count = '1';
          scope.id = '2';
          scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });
    
    describe('gene-in-node.component', ()=>{
      beforeEach(() => {
        angular.module('hgnc.genegroup', []);
        angular.module('hgnc.genegroup').service('Genegroup', Genegroup);
        angular.module('hgnc.genegroup').component('genesInNode', GenesInNode);
      });
      beforeEach(angular.mock.module('templates'));
      beforeEach(angular.mock.module('ui.bootstrap'));
      beforeEach(angular.mock.module('ngTable'));
      beforeEach(angular.mock.module('ngTableExport'));
      beforeEach(angular.mock.module('hgnc.components'));
      beforeEach(angular.mock.module('hgnc.genegroup'));
      describe('controller', () => {
        let $componentController, $rootScope, $q, ctrl;
      
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
          $q = $injector.get('$q');
        }));

        beforeEach(() => {
          ctrl = $componentController('genesInNode', null, {
            group: 139,
            genes: [{
              approvedName: '',
              approvedSymbol: '',
              chromosome: '',
              commonRootSymbol: [
                'AGPAT'
              ],
              customSort: 'AGPAT1',
              ensemblGeneID: 'ENSG00000204310',
              groupID: '46',
              groupName: '1-acylglycerol-3-phosphate O-acyltransferases',
              hgncID: '324',
              highlight: true,
              locusType: 'gene with protein product',
              ncbiGeneID: '10554',
              previousSymbols: [],
              status: 'Approved',
              synonyms: [{
                symbol: 'LPAAT-alpha'
              }],
              vegaGeneID: 'OTTHUMG00000031210'
            }]
          });
        });

        it('should exist', () => expect(ctrl).toBeDefined());

        describe('.constructor()', () => {
          let $httpBackend, statsResponseHandler, changes;
          beforeEach(angular.mock.inject(($injector) => {
            $httpBackend = $injector.get('$httpBackend');
          }));
          beforeEach(() => {
            statsResponseHandler = $httpBackend.whenGET('/cgi-bin/genegroup/locus-type-stats?id=139').respond(204);
            spyOn(ctrl._Genegroup, 'getLocusTypeStats').and.callThrough();
            changes = new StubChanges().addInitialChange('group', 139).build();
          });
          it('should have a ._Modal', () => expect(ctrl._Modal).toBeDefined());
          it('should have .showTable set to false', () => expect(ctrl.showTable).toBe(false));
          it('should create a table within onChanges', () => {
            ctrl.$onChanges(changes);
            expect(ctrl.tableParams).toBeDefined();
          });
          it('should set showTable to true within onChanges', () => {
            ctrl.$onChanges(changes);
            expect(ctrl.showTable).toBe(true);
          });

          it('should call .onChanges (status 204)', () => {
            ctrl.$onChanges(changes);
            $httpBackend.flush();
            expect(ctrl._Genegroup.getLocusTypeStats).toHaveBeenCalled();
            expect(ctrl.stats).not.toBeDefined();
            expect(ctrl.message).toBe('Group stats not found');
          });
          it('should call .onChanges (status 500)', () => {
            statsResponseHandler.respond(500);
            ctrl.$onChanges(changes);
            expect($httpBackend.flush).toThrow();
            expect(ctrl._Genegroup.getLocusTypeStats).toHaveBeenCalled();
            expect(ctrl.stats).not.toBeDefined();
          });
          it('should call .onChanges (status 500)', () => {
            statsResponseHandler.respond(200,{
              locusTypes: [{
                locusType: 'wibble',
                count: 1
              }],
              total: 1
            });
            ctrl.$onChanges(changes);
            $httpBackend.flush();
            expect(ctrl._Genegroup.getLocusTypeStats).toHaveBeenCalled();
            expect(ctrl.stats).toBeDefined();
          });
        });

        describe('.toggleTable()', () => {
          it('should exist', () => expect(ctrl.toggleTable).toBeDefined());
          it('should change .showTable to true if = false',() => {
            ctrl.showTable = false;
            ctrl.toggleTable();
            expect(ctrl.showTable).toBe(true);
          });
          it('should change .showTable to false if = true',() => {
            ctrl.showTable = true;
            ctrl.toggleTable();
            expect(ctrl.showTable).toBe(false);
          });
        });

        describe('.showStats()', () => {
          beforeEach(() => {
            spyOn(ctrl._Modal, 'open');
          });
          it('should exist', () => expect(ctrl.showStats).toBeDefined());
          it('should call _Modal.open()', () => {
            ctrl.showStats();
            expect(ctrl._Modal.open).toHaveBeenCalled();
          });
        });        
      });

      describe('component', () => {
        let scope, compile, element;
        beforeEach(angular.mock.inject((_$rootScope_, _$compile_, $httpBackend) => {
          scope = _$rootScope_.$new();
          compile = _$compile_;
          $httpBackend.whenGET('/cgi-bin/genegroup/locus-type-stats?id=2').respond(200, {
            status: 204
          });
          element = compile(angular.element('<genes-in-node data-genes="genes" data-group="id"></genes-in-node>'))(scope);
        }));
        
        it('should create the component', () => {
          scope.genes = [];
          scope.id = '2';
          scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });

    describe('pfam-dom-draw.component', () => {
      beforeEach(() => {
        angular.module('hgnc.genegroup', []);
        angular.module('hgnc.genegroup').component('domDraw', PfamDomDraw);
      });
      beforeEach(angular.mock.module('templates'));
      beforeEach(angular.mock.module('hgnc.genegroup'));
      describe('controller', () => {
        let $componentController, $rootScope, ctrl;
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
        }));

        beforeEach(() => {
          ctrl = $componentController('domDraw', null, {
            uniprot: 'P08908',
            gene: 'HTR1A',
            geneId: '5286'
          });
        });
        it('should exist', () => expect(ctrl).toBeDefined());
        describe('.constructor()', () => {
          let changes;
          beforeEach(() => {
            changes = new StubChanges().addInitialChange('geneId', 139).build();
          });
          it('should have .panelOpen set to true', () => expect(ctrl.panelOpen).toBe(true));
          it('should have .uniprot set', () => expect(ctrl.uniprot).toBe('P08908'));
          it('should have .gene set', () => expect(ctrl.gene).toBe('HTR1A'));
          it('should have .geneId set', () => expect(ctrl.geneId).toBe('5286'));
          it('should call .pfamDomDraw.pfam_doms when .onChanges activated', () => {
            spyOn(ctrl.constructor, '_pfamDomDrawFactory').and.returnValue({
              pfam_doms: () => 'OK'
            });
            ctrl.$onChanges(changes);
            expect(ctrl.constructor._pfamDomDrawFactory).toHaveBeenCalled();
          });
        });
        describe('PfamDomDrawCtrl._pfamDomDrawFactory()', () => {
          it('should create a PfamDomDraw', () => {
            const dom = ctrl.constructor._pfamDomDrawFactory();
            expect(dom.constructor.name).toBe('PfamDomDraw');
          });
        });
        describe('.togglePanel()', () => {
          it('should exist', () => expect(ctrl.togglePanel).toBeDefined());
          it('should change .showPanel to true if = false',() => {
            ctrl.panelOpen = false;
            ctrl.togglePanel();
            expect(ctrl.panelOpen).toBe(true);
          });
          it('should change .showPanel to false if = true',() => {
            ctrl.panelOpen = true;
            ctrl.togglePanel();
            expect(ctrl.panelOpen).toBe(false);
          });
        });
      });
      describe('component', () => {
        let scope, compile, element, ctrl, spy, $componentController;
        beforeEach(angular.mock.inject(($injector) => {
          scope = $injector.get('$rootScope').$new();
          compile = $injector.get('$compile');
          $componentController = $injector.get('$componentController');
          
        }));
        
        beforeEach(() => {
          ctrl = $componentController('domDraw');
          spy = jasmine.createSpy('pfam_doms');
          spyOn(ctrl.constructor, '_pfamDomDrawFactory').and.returnValue({pfam_doms: spy});
          scope.prot = 'P08908';
          scope.gene = 'HTR1A';
          scope.id = '5286';
          element = compile(angular.element('<dom-draw data-uniprot="prot" data-gene="gene" data-gene-id="id"></dom-draw>'))(scope);
          scope.$digest();
        });

        it('should create the component', () => {
          expect(element.children()[0]).toBeDefined();
        });

        it('should attept to draw the domains', () => {
          expect(spy).toHaveBeenCalled();
        });
      });
    });

    describe('hag.component', () => {
      beforeEach(() => {
        angular.module('hgnc.genegroup', []);
        angular.module('hgnc.genegroup').component('hagMap', Hag);
      });
      beforeEach(angular.mock.module('templates'));
      beforeEach(angular.mock.module('hgnc.components'));
      beforeEach(angular.mock.module('hgnc.genegroup'));

      describe('controller', () => {
        let $componentController, $rootScope, ctrl;
      
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
        }));

        beforeEach(() => {
          ctrl = $componentController('hagMap', null, {
            group: 154
          });
        });

        it('should exist', () => expect(ctrl).toBeDefined());
        describe('.constructor()', () => {
          let changes;
          
          beforeEach(() => {
            changes = new StubChanges().addInitialChange('group', 139).build();
          });
          it('should have .panelOpen set to true', () => expect(ctrl.panelOpen).toBe(true));
          it('should have .ggMap as undefined', () => expect(ctrl.ggMap).not.toBeDefined());
          it('should have .group set to 154', () => expect(ctrl.group).toBe(154));
          it('should call new GGMap when .onChanges activated', () => {
            spyOn(ctrl.constructor, '_ggMapFactory');
            ctrl.$onChanges(changes);
            expect(ctrl.constructor._ggMapFactory).toHaveBeenCalled();
          });
        });
        describe('HAGCtrl._ggMapFactory()', () => {
          it('should create a GGMap', () => {
            const map = ctrl.constructor._ggMapFactory();
            expect(map.constructor.name).toBe('GGMap');
          });
        });
        describe('.togglePanel()', () => {
          it('should exist', () => expect(ctrl.togglePanel).toBeDefined());
          it('should change .showPanel to true if = false',() => {
            ctrl.panelOpen = false;
            ctrl.togglePanel();
            expect(ctrl.panelOpen).toBe(true);
          });
          it('should change .showPanel to false if = true',() => {
            ctrl.panelOpen = true;
            ctrl.togglePanel();
            expect(ctrl.panelOpen).toBe(false);
          });
        });
      });

      describe('component', () => {
        let scope, compile, element, ctrl, spy, $componentController;
        beforeEach(angular.mock.inject(($injector) => {
          scope = $injector.get('$rootScope').$new();
          compile = $injector.get('$compile');
          $componentController = $injector.get('$componentController');
        }));
        beforeEach(() => {
          ctrl = $componentController('hagMap');
          scope.id = '2';
          element = compile(angular.element('<hag-map data-group="id"></hag-map>'))(scope);
          scope.$digest();
          
        });
        
        it('should create the component', () => {
          expect(element.children()[0]).toBeDefined();
        });

      });

    });
  });
});