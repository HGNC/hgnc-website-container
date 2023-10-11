import angular from 'angular';
import 'angular-mocks';
import 'angular-ui-bootstrap';
import StubChanges from 'angular-stub-changes';
import './../config/app.templates';
import './../components';

import './index.js';

const jasmine = window.jasmine;

describe('HCOP', () => {
  describe('hcop.service', () => {
    let Service, $httpBackend, $q, $http;
    beforeEach(angular.mock.module('hgnc.hcop'));
    beforeEach(angular.mock.inject((HCOP, $injector) => {
      Service = HCOP;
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

    describe('.getResult()', () => {
      let requestHandler, params;
      beforeEach(() => {
        params = {
          query: 'BRAF*',
          qType: 'symbol',
          qTaxID: '9606',
          tTaxIDs: ['9598']
        };
        requestHandler = $httpBackend.whenGET('/cgi-bin/orthologs/hcop?q_type=symbol&q=BRAF%25&q_tax_id=9606&t_tax_id=9598');
      });
      it('should exist', () => expect(Service.getResult).toBeDefined());
      it('should use GET and return a successful promise if OK', () => {
        requestHandler.respond(200, 'OK');
        Service.getResult(params).then((res) => {
          expect(res).toBe('OK');
        });
        $httpBackend.flush();
      });
      it('should use GET and return an error if NOT OK', () => {
        requestHandler.respond(500, 'ERROR');
        Service.getResult(params).catch((error) => {
          expect(error.status).not.toBe(200);
          expect(error.status).not.toBe(204);
        });
        $httpBackend.flush();
      });
      it('should use GET and return and error with html', () => {
        requestHandler.respond(204);
        Service.getResult(params).catch((error) => {
          expect(error.status).toBe(204);
          expect(error.data).toBe('<span><strong>Not found</strong>: BRAF%25</span>');
        });
        $httpBackend.flush();
      });
    });

    describe('.getMatchingSymbols()', () => {
      let requestHandler, params;
      beforeEach(() => {
        params = {
          query: 'BRAF*',
          qTaxID: '9606'
        };
        requestHandler = $httpBackend.whenGET('/cgi-bin/orthologs/hcop-symbols?q=BRAF%25&suffix=b&taxID=9606');
      });
      it('should exist', () => expect(Service.getMatchingSymbols).toBeDefined());
      it('should use GET and return a successful promise if OK', () => {
        requestHandler.respond(200, 'OK');
        Service.getMatchingSymbols(params).then((res) => {
          expect(res).toBe('OK');
        });
        $httpBackend.flush();
      });
      it('should use GET and return an error if NOT OK', () => {
        requestHandler.respond(500, 'ERROR');
        Service.getMatchingSymbols(params).catch((error) => {
          expect(error.status).not.toBe(200);
          expect(error.status).not.toBe(204);
        });
        $httpBackend.flush();
      });
      it('should use GET and return and error with html', () => {
        requestHandler.respond(204);
        Service.getMatchingSymbols(params).catch((error) => {
          expect(error.status).toBe(204);
          expect(error.data).toBe('<span><strong>Not found</strong>: BRAF%25</span>');
        });
        $httpBackend.flush();
      });
    });
  });

  describe('file-saver.service', () => {
    let Service, data;
    const mockdata = {
      BRAF: {
        data: {
          chrom_location: '7q34',
          class: 'Approved',
          ensembl_id: 'ENSG00000157764',
          gene_name: 'B-Raf proto-oncogene, serine/threonine kinase',
          gene_name_source: 'HGNC',
          gene_symbol: 'BRAF',
          gene_symbol_link: '/data/gene-symbol-report/#!/hgnc_id/HGNC:1097',
          gene_symbol_source: 'HGNC',
          locus_type: 'gene with protein product',
          locus_type_source: 'HGNC',
          mod_id: 'HGNC:1097',
          mod_source: 'HGNC',
          ncbi_gene_id: '673',
          predictions: [[{
            chrom_location: '7',
            class: 'Approved',
            ensembl_id: 'ENSPTRG00000019769',
            evidence: [{
              source: 'HomoloGene',
              url: 'https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197'
            },{
              source: 'Treefam',
              url: 'http://www.treefam.org/family/ENSPTRP00000033866#tabview=tab1'
            }],
            gene_name: 'B-Raf proto-oncogene, serine/threonine kinase',
            gene_name_source: 'VGNC',
            gene_symbol: 'BRAF',
            gene_symbol_source: 'VGNC',
            locus_type: 'gene with protein product',
            locus_type_source: 'VGNC',
            mod_id: 'VGNC:14003',
            ncbi_gene_id: '463781',
            reciprocal: '/tools/hcop/#!/?q=ENSPTRG00000019769&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=submit',
            species_name: 'Chimp',
            tax_id: '9598'
          },{
            chrom_location: '3',
            class: 'Approved',
            ensembl_id: 'ENSPTRG00000014635',
            evidence: [{
              source: 'HomoloGene',
              url: 'https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197'
            }],
            gene_name: 'Raf-1 proto-oncogene, serine/threonine kinase',
            gene_name_source: 'VGNC',
            gene_symbol: 'RAF1',
            gene_symbol_source: 'VGNC',
            locus_type: 'gene with protein product',
            locus_type_source: 'VGNC',
            mod_id: 'VGNC:12161',
            ncbi_gene_id: '460182',
            reciprocal: '/tools/hcop/#!/?q=ENSPTRG00000014635&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=submit',
            species_name: 'Chimp',
            tax_id: '9598'
          }]],
          species_name: 'Human',
          tax_id: '9606'
        },
        index: 0
      }
    };
    const textResult = [
      'Primary species	Ortholog species	Primary symbol	Ortholog symbol	Primary species DBID	Ortholog species DBID	Primary Ensembl ID	Ortholog Ensembl ID	Primary NCBI gene ID	Ortholog NCBI gene ID	Assertion source(s)',
      'Human	Chimp	BRAF	BRAF	HGNC:1097	VGNC:14003	ENSG00000157764	ENSPTRG00000019769	673	463781	HomoloGene,Treefam',
      'Human	Chimp	BRAF	RAF1	HGNC:1097	VGNC:12161	ENSG00000157764	ENSPTRG00000014635	673	460182	HomoloGene'].join("\n");
    const jsonResult = [
      '{"BRAF":{',
        '"data":{',
          '"chrom_location":"7q34",',
          '"class":"Approved",',
          '"ensembl_id":"ENSG00000157764",',
          '"gene_name":"B-Raf proto-oncogene, serine/threonine kinase",',
          '"gene_name_source":"HGNC",',
          '"gene_symbol":"BRAF",',
          '"gene_symbol_link":"/data/gene-symbol-report/#!/hgnc_id/HGNC:1097",',
          '"gene_symbol_source":"HGNC",',
          '"locus_type":"gene with protein product",',
          '"locus_type_source":"HGNC",',
          '"mod_id":"HGNC:1097",',
          '"mod_source":"HGNC",',
          '"ncbi_gene_id":"673",',
          '"predictions":[[{',
            '"chrom_location":"7",',
            '"class":"Approved",',
            '"ensembl_id":"ENSPTRG00000019769",',
            '"evidence":[{',
              '"source":"HomoloGene",',
              '"url":"https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"',
            '},{',
              '"source":"Treefam",',
              '"url":"http://www.treefam.org/family/ENSPTRP00000033866#tabview=tab1"',
            '}],',
            '"gene_name":"B-Raf proto-oncogene, serine/threonine kinase",',
            '"gene_name_source":"VGNC",',
            '"gene_symbol":"BRAF",',
            '"gene_symbol_source":"VGNC",',
            '"locus_type":"gene with protein product",',
            '"locus_type_source":"VGNC",',
            '"mod_id":"VGNC:14003",',
            '"ncbi_gene_id":"463781",',
            '"reciprocal":"/tools/hcop/#!/?q=ENSPTRG00000019769&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=submit",',
            '"species_name":"Chimp","tax_id":"9598"',
          '},{',
            '"chrom_location":"3",',
            '"class":"Approved",',
            '"ensembl_id":"ENSPTRG00000014635",',
            '"evidence":[{',
              '"source":"HomoloGene",',
              '"url":"https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"',
            '}],',
            '"gene_name":"Raf-1 proto-oncogene, serine/threonine kinase",',
            '"gene_name_source":"VGNC",',
            '"gene_symbol":"RAF1",',
            '"gene_symbol_source":"VGNC",',
            '"locus_type":"gene with protein product",',
            '"locus_type_source":"VGNC",',
            '"mod_id":"VGNC:12161",',
            '"ncbi_gene_id":"460182",',
            '"reciprocal":"/tools/hcop/#!/?q=ENSPTRG00000014635&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=submit",',
            '"species_name":"Chimp",',
            '"tax_id":"9598"',
          '}]],',
          '"species_name":"Human",',
          '"tax_id":"9606"',
        '},',
        '"index":0',
      '}}'
    ].join('');
    
    beforeEach(angular.mock.module('hgnc.hcop'));
    beforeEach(angular.mock.inject((HCOPFileSaver, $injector) => {
      Service = HCOPFileSaver;
    }));

    it('should exist', () => expect(Service).toBeDefined());
    describe('.constructor()', () => {
      it('should have a FileSaver', () => expect(Service._FileSaver).toBeDefined());
      it('should have a Blob', () => expect(Service._Blob).toBeDefined());
    });

    describe('.toText()', () => {
      let createdFile;
      beforeEach(()=>{
        class Blob {
          constructor(files, header){
            this.file = files[0],
            this.header = header.type
          }
        };
        Service._Blob = Blob;
        Service._FileSaver = {
          saveAs: (blob, fileName) => {
            createdFile = {
              content: blob.file,
              fileName: fileName,
              header : blob.header
            };
          }
        };
        Service.toText(mockdata);
      });

      it('should create a text file', () => {
        expect(createdFile.content).toBe(textResult);
        expect(createdFile.header).toBe('text/plain; charset=utf-8');
        expect(createdFile.fileName).toEqual(jasmine.stringMatching(/^hcop-\d+\.txt$/));
      });
    });
    describe('.toJSON()', () => {
      let createdFile;
      beforeEach(()=>{
        class Blob {
          constructor(files, header){
            this.file = files[0],
            this.header = header.type
          }
        };
        Service._Blob = Blob;
        Service._FileSaver = {
          saveAs: (blob, fileName) => {
            createdFile = {
              content: blob.file,
              fileName: fileName,
              header : blob.header
            };
          }
        };
        Service.toJSON(mockdata);
      });
      it('should create a JSON file', () => {
        expect(createdFile.content).toBe(jsonResult);
        expect(createdFile.header).toBe('application/json');
        expect(createdFile.fileName).toEqual(jasmine.stringMatching(/^hcop-\d+\.json$/));
      });
    });
  });

  describe('bulk-download.component', () => {
    beforeEach(angular.mock.module('templates'));
    
    beforeEach(angular.mock.module('hgnc.hcop'));
    
    describe('controller', () => {
      let $componentController, $rootScope, ctrl;
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
      }));

      beforeEach(() => {
        ctrl = $componentController('hcopBulkDownload');
      });

      it('should exists', () => expect(ctrl).toBeDefined());

      describe('.constructer()', () => {
        it('should have an instance of $window', () => {
          expect(ctrl._$window.constructor.name).toBe('Window');
        });

        it('should have bulkOrth set to chimp by default', () => {
          expect(ctrl.bulkOrth).toBe('chimpanzee');
        });

        it('should have bulkOrthCols set to six by default', () => {
          expect(ctrl.bulkOrthCols).toBe('six');
        });

        it('should have bulkAllCols set to seven by default', () => {
          expect(ctrl.bulkAllCols).toBe('seven');
        });
      });

      describe('methods', () => {
        beforeEach(() => {
          ctrl._$window = {
            location: {
              href: ''
            }
          };
        });

        describe('.downloadComparisons()', () => {
          beforeEach(() => {
            ctrl.downloadComparisons();
          });
          it('should create a download url', () => {
            expect(ctrl._$window.location.href).toBe('http://ftp.ebi.ac.uk/pub/databases/genenames/hcop/human_chimpanzee_hcop_six_column.txt.gz');
          });
        });

        describe('.downloadAll()', () => {
          beforeEach(() => {
            ctrl.downloadAll();
          });
          it('should create a download url', () => {
            expect(ctrl._$window.location.href).toBe('http://ftp.ebi.ac.uk/pub/databases/genenames/hcop/human_all_hcop_seven_column.txt.gz');
          });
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
        const element = compile(angular.element('<hcop-bulk-download></hcop-bulk-download>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
  });

  describe('form.component', () => {
    beforeEach(angular.mock.module('templates'));
    
    beforeEach(angular.mock.module('hgnc.hcop'));

    describe('controller', () => {
      let $componentController, $rootScope, $compile, ctrl;
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
        $compile = $injector.get('$compile');
      }));

      beforeEach(() => {
        ctrl = $componentController('hcopForm');
      });

      it('should exists', () => expect(ctrl).toBeDefined());
      
      describe('.constructor()', () => {
        
        it('should store $scope', () => expect(ctrl._$scope.constructor.name).toBe('Scope'));
        it('should store $window', () => expect(ctrl._$window.constructor.name).toBe('Window'));
        it('should store $location', () => expect(ctrl._$location).toBeDefined());
        it('should store $exceptionHandler', () => expect(ctrl._$exceptionHandler).toBeDefined());
        it('should store $sce', () => expect(ctrl._$sce).toBeDefined());
        it('should store HCOPService', () => expect(ctrl._HCOPService.constructor.name).toBe('HCOP'));
        it('should store HCOPFileSaver', () => expect(ctrl._HCOPFileSaver.constructor.name).toBe('HCOPFileSaver'));
        it('should see if the browser supports file reading', () => expect(typeof ctrl.browser.supportsFileReading).toBe('boolean'));
        it('should have querySpecies objects', () => {
          for(let i = 0; i < ctrl.querySpecies.length; i++){
            expect(typeof ctrl.querySpecies[i].name).toBe('string');
            expect(typeof ctrl.querySpecies[i].value).toBe('number');
            expect(typeof ctrl.querySpecies[i].filter).toBe('boolean');
            expect(typeof ctrl.querySpecies[i].disabled).toBe('boolean');
          }
        });
        
        it('should have resource objects', () => {
          for(let i = 0; i < ctrl.resources.length; i++){
            expect(typeof ctrl.resources[i].name).toBe('string');
            expect(ctrl.resources[i].icon).toMatch(/^\/img\/.+\.png$/);
            expect(ctrl.resources[i].logo).toMatch(/^\/img\/.+\.png$/);
            expect(typeof ctrl.resources[i].value).toBe('string');
            expect(typeof ctrl.resources[i].filter).toBe('boolean');
            expect(typeof ctrl.resources[i].disabled).toBe('boolean');
          }
        });

        it('should have a queryTypesArchive object', () => {
          for(let key in ctrl.queryTypesArchive){
            if (ctrl.queryTypesArchive.hasOwnProperty(key)) {
              expect(key).toMatch(/^\d+$/);
              for(let i = 0; i < ctrl.queryTypesArchive[key].length; i++){
                expect(typeof ctrl.queryTypesArchive[key][i].value).toBe('string');
                expect(typeof ctrl.queryTypesArchive[key][i].name).toBe('string');
              }
            };
          }
        });

        it('should have a speciesResRules object', () => {
          for(let key in ctrl.speciesResRules){
            if (ctrl.speciesResRules.hasOwnProperty(key)) {
              expect(key).toMatch(/^\d+$/);
              for(let i = 0; i < ctrl.speciesResRules[key].length; i++){
                expect(typeof ctrl.speciesResRules[key][i]).toBe('number');
              }
            };
          }
        });
        
        it('should have queryTaxID set to the first query species', () => expect(ctrl.queryTaxID).toBe(ctrl.querySpecies[0]));
        it('should have a default query type', () => expect(ctrl.queryType).toBe(ctrl.queryTypesArchive[ctrl.queryTaxID.value][0]))
        it('should have selectedAllComparitors set to true', () => expect(ctrl.selectedAllComparitors).toBe(true));
        it('should have selectedAllResources set to true', () => expect(ctrl.selectedAllResources).toBe(true));
        it('should have default outputType set to html', () => expect(ctrl.outputType).toBe('html'));
        it('should have the query array as empty', () => expect(ctrl.queries.length).toBe(0));
        it('should have a tTaxIDs array with "all" as the only element', () => expect(ctrl.tTaxIDs[0]).toBe('all'));
        it('should have ignoreQtypeDefaults set to false', () => expect(ctrl.ignoreQtypeDefaults).toBe(false));
        it('should create a report queue', () => expect(ctrl.reportQueue.constructor.name).toBe('Queue'));
        it('should create a symbol queue', () => expect(ctrl.symbolQueue.constructor.name).toBe('Queue'));
        it('should call .querySpeciesSpecificOptions()', () => {
          spyOn(ctrl, 'querySpeciesSpecificOptions');
          ctrl.$onInit();
          expect(ctrl.querySpeciesSpecificOptions).toHaveBeenCalled();
        });
        it('should call .parseURLQuery()', () => {
          spyOn(ctrl, 'parseURLQuery');
          ctrl.$onInit();
          expect(ctrl.parseURLQuery).toHaveBeenCalled();
        });
      });

      describe('.parseURLQuery()', () => {
        beforeEach(() => {
          spyOn(ctrl, 'splitQuery');
          spyOn(ctrl, 'send');

          ctrl._$location = {
            search: () => {
              return {
                q: 'BRAF',
                qtype: 'symbol',
                qtax_id: '9606',
                ttax_id: '9598',
                submit: 'submit'
              };
            }
          };
          ctrl.parseURLQuery();
        });
        it('should exist', () => expect(ctrl.parseURLQuery).toBeDefined());
        it('should call .splitQuery()', () => expect(ctrl.splitQuery).toHaveBeenCalled());
        it('should call .send()', () => expect(ctrl.send).toHaveBeenCalled());
        it('should set .queryTaxID', () => {
          const expSpecies = {
            name:  'Human',
            value: 9606,
            filter: true,
            disabled: true
          };
          expect(ctrl.queryTaxID).toEqual(expSpecies);                  
        });
        it('should set .query', () => expect(ctrl.query).toBe('BRAF'));
        it('should set .tTaxIDs', () => expect(ctrl.tTaxIDs).toEqual(['9598']));
        it('should set .queryType', () => {
          const expQtype = {value: 'symbol',  name: 'Approved symbol(s)'};
          expect(ctrl.queryType).toEqual(expQtype);
        });
      });

      describe('.querySpeciesSpecificOptions()', () => {
        let expSpeciesA, expSpeciesB;
        beforeEach(() => {
          spyOn(ctrl, 'specDependentRes');
          spyOn(ctrl, 'comparitorSpeciesSpecificOptions');
          expSpeciesA = {
            name:  'Human',
            value: 9606,
            filter: true,
            disabled: true
          };
          expSpeciesB = {
            name:  'Chimp',
            value: 9598,
            filter: true,
            disabled: false
          };
          ctrl.querySpeciesSpecificOptions(expSpeciesA);
        });

        
        it('should exist', () => {
          ctrl.querySpeciesSpecificOptions(expSpeciesA);
          expect(ctrl.querySpeciesSpecificOptions).toBeDefined();
        });
        it('should call .specDependentRes()', () => {
          ctrl.querySpeciesSpecificOptions(expSpeciesA);
          expect(ctrl.specDependentRes).toHaveBeenCalled();
        });
        it('should call .comparitorSpeciesSpecificOptions()', () => {
          ctrl.querySpeciesSpecificOptions(expSpeciesA);
          expect(ctrl.comparitorSpeciesSpecificOptions).toHaveBeenCalled();
        });
        it('should set .comparitors', () => {
          const querySpeciesA = [
            {
              name:  'Chimp',
              value: 9598,
              filter: true,
              disabled: false
            },
            {
              name:  'Macaque',
              value: 9544,
              filter: true,
              disabled: false
            },
            {
              name:  'Mouse',
              value: 10090,
              filter: true,
              disabled: false
            },
            {
              name:  'Rat',
              value: 10116,
              filter: true,
              disabled: false
            },
            {
              name:  'Dog',
              value: 9615,
              filter: true,
              disabled: false
            },
            {
              name:  'Horse',
              value: 9796,
              filter: true,
              disabled: false
            },
            {
              name:  'Cattle',
              value: 9913,
              filter: true,
              disabled: false
            },
            {
              name:  'Opossum',
              value: 13616,
              filter: true,
              disabled: false
            },
            {
              name:  'Pig',
              value: 9823,
              filter: true,
              disabled: false
            },
            {
              name:  'Platypus',
              value: 9258,
              filter: true,
              disabled: false
            },
            {
              name:  'Chicken',
              value: 9031,
              filter: true,
              disabled: false
            },
            {
              name:  'Anole lizard',
              value: 28377,
              filter: true,
              disabled: false
            },
            {
              name:  'Xenopus',
              value: 8364,
              filter: true,
              disabled: false
            },
            {
              name:  'Zebrafish',
              value: 7955,
              filter: true,
              disabled: false
            },
            {
              name:  'C.elegans',
              value: 6239,
              filter: true,
              disabled: false
            },
            {
              name:  'Fruitfly',
              value: 7227,
              filter: true,
              disabled: false
            },
            {
              name:  'S.cerevisiae',
              value: 4932,
              filter: true,
              disabled: false
            }
          ];
          const querySpeciesB = [{
            name:  'Human',
            value: 9606,
            filter: true,
            disabled: true
          }];
          ctrl.querySpeciesSpecificOptions(expSpeciesA);
          expect(ctrl.comparitors).toEqual(querySpeciesA);
          ctrl.querySpeciesSpecificOptions(expSpeciesB);
          expect(ctrl.comparitors).toEqual(querySpeciesB);
        });
        
        it('should set .queryType', () => {
          const querySpecies = [{
            name:  'Human',
            value: 9606,
            filter: true,
            disabled: true
          }];
          ctrl.ignoreQtypeDefaults = false;
          ctrl.querySpeciesSpecificOptions(querySpecies);
          expect(ctrl.queryType).toEqual({value: 'symbol',  name: 'Approved symbol(s)'});
          expect(ctrl.ignoreQtypeDefaults).toBe(false);
        });
        
        it('should set .queryTypes', () => {
          const querySpecies = [{
            name:  'Human',
            value: 9606,
            filter: true,
            disabled: true
          }];
          ctrl.ignoreQtypeDefaults = true;
          ctrl.querySpeciesSpecificOptions(querySpecies);
          expect(ctrl.queryTypes).toEqual([
            {value: 'symbol',  name: 'Approved symbol(s)'},
            {value: 'name',    name: 'Approved name contains'},
            {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
            {value: 'egene',   name: 'NCBI Gene ID(s)'},
            {value: 'hgnc',    name: 'HGNC ID(s)'}
          ]);
        });
      });
      
      describe('.comparitorSpeciesSpecificOptions()', () => {
        beforeEach(() => {
          spyOn(ctrl, 'specDependentRes');
          ctrl.comparitors = [
            {
              name:  'Chimp',
              value: 9598,
              filter: true,
              disabled: false
            },
            {
              name:  'Macaque',
              value: 9544,
              filter: true,
              disabled: false
            },
            {
              name:  'Mouse',
              value: 10090,
              filter: true,
              disabled: false
            },
            {
              name:  'Rat',
              value: 10116,
              filter: true,
              disabled: false
            },
            {
              name:  'Dog',
              value: 9615,
              filter: true,
              disabled: false
            },
            {
              name:  'Horse',
              value: 9796,
              filter: true,
              disabled: false
            },
            {
              name:  'Cattle',
              value: 9913,
              filter: true,
              disabled: false
            },
            {
              name:  'Opossum',
              value: 13616,
              filter: true,
              disabled: false
            },
            {
              name:  'Pig',
              value: 9823,
              filter: true,
              disabled: false
            },
            {
              name:  'Platypus',
              value: 9258,
              filter: true,
              disabled: false
            },
            {
              name:  'Chicken',
              value: 9031,
              filter: true,
              disabled: false
            },
            {
              name:  'Anole lizard',
              value: 28377,
              filter: true,
              disabled: false
            },
            {
              name:  'Xenopus',
              value: 8364,
              filter: true,
              disabled: false
            },
            {
              name:  'Zebrafish',
              value: 7955,
              filter: true,
              disabled: false
            },
            {
              name:  'C.elegans',
              value: 6239,
              filter: true,
              disabled: false
            },
            {
              name:  'Fruitfly',
              value: 7227,
              filter: true,
              disabled: false
            },
            {
              name:  'S.cerevisiae',
              value: 4932,
              filter: true,
              disabled: false
            }
          ];
          
          ctrl.comparitorSpeciesSpecificOptions();
        });

        it('should exist', () => expect(ctrl.comparitorSpeciesSpecificOptions).toBeDefined());
        it('should have called', () => expect(ctrl.specDependentRes).toHaveBeenCalled());
        it('should set the .tTaxIDs', () => {
          expect(ctrl.tTaxIDs).toEqual([
            9598, 9544, 10090, 10116, 9615, 9796, 9913, 13616, 9823, 9258, 9031, 28377, 8364, 7955, 6239, 7227, 4932
          ]);
        });
      });
      
      describe('.submitReportQueue()', () => {
        let qparams, $q, $httpBackend, responseHandler;

        beforeEach(angular.mock.inject(($injector) => {
          $httpBackend = $injector.get('$httpBackend');
        }));

        beforeEach(() => {
          qparams = {
            query:   'BRAF',
            qType:   'symbol',
            qTaxID:  9606,
            tTaxIDs: ['9598']
          };
          responseHandler = $httpBackend.whenGET('/cgi-bin/orthologs/hcop?q_type=symbol&q=BRAF&q_tax_id=9606&t_tax_id=9598').respond(200, 'OK');
          ctrl.dataset = {
            BRAF: {
              index: 0,
              data: undefined
            }
          };
          ctrl.submitReportQueue(qparams);
          $httpBackend.flush();
        });

        afterEach(() => {
          $httpBackend.verifyNoOutstandingRequest();
          $httpBackend.verifyNoOutstandingExpectation();
        });
        it('should exist', () => expect(ctrl.submitReportQueue).toBeDefined());
        it('should submit to the report queue', () => {
          expect(ctrl.dataset).toEqual({BRAF: { index: 0, data: 'OK' }});
        });
      });

      describe('.send()',() => {
        let $httpBackend, responseHandler;
        
        beforeEach(angular.mock.inject(($injector) => {
          $httpBackend = $injector.get('$httpBackend');
        }));
        
        afterEach(() => {
          $httpBackend.verifyNoOutstandingRequest();
          $httpBackend.verifyNoOutstandingExpectation();
        });
        
        beforeEach(() => {
          spyOn(ctrl, 'submitReportQueue');
          responseHandler = $httpBackend.whenGET('/cgi-bin/orthologs/hcop-symbols?q=BRAF%25&suffix=a&taxID=9606').respond(200, ['BRAF']);
        });

        it('should exist', () => expect(ctrl.send).toBeDefined());

        it('should call .submitReportQueue()', () => {
          ctrl.queries = ['BRAF'];
          ctrl.queryType = {value: 'symbol'};
          ctrl.queryTaxID = {value: 9606};
          ctrl.tTaxIDs = ['9598'];
          ctrl.send();
          expect(ctrl.submitReportQueue).toHaveBeenCalled();
        });

        it('should handle wildcard query and call .submitReportQueue()', () => {
          ctrl.queries = ['BRAF*'];
          ctrl.queryType = {value: 'symbol'};
          ctrl.queryTaxID = {value: 9606};
          ctrl.tTaxIDs = ['9598'];
          ctrl.send();
          $httpBackend.flush();
          expect(ctrl.submitReportQueue).toHaveBeenCalled();
        });

        it('should create an error if problem with wildcard query', () => {
          responseHandler.respond(500, 'ERROR');
          ctrl.queries = ['BRAF*'];
          ctrl.queryType = {value: 'symbol'};
          ctrl.queryTaxID = {value: 9606};
          ctrl.tTaxIDs = ['9598'];
          ctrl.send();
          $httpBackend.flush();
          expect(ctrl.dataset['BRAF*'].data.error.constructor.name).toBe('TrustedValueHolderType');
        });

        it('should create an error if the user wildcards a non-symbolic query', () => {
          ctrl.queries = ['1097*'];
          ctrl.queryType = {value: 'hgnc_id'};
          ctrl.queryTaxID = {value: 9606};
          ctrl.tTaxIDs = ['9598'];
          ctrl.send();
          expect(ctrl.dataset['1097*'].data.error.constructor.name).toBe('TrustedValueHolderType');
        });
      });

      describe('.toJSON()', () => {
        beforeEach(() => {
          spyOn(ctrl._HCOPFileSaver, 'toJSON');
          ctrl.toJSON();
        });
        it('should exist', () => expect(ctrl.toJSON).toBeDefined());
        it('should call ._HCOPFileSaver.toJSON', () => expect(ctrl._HCOPFileSaver.toJSON).toHaveBeenCalled());
      });

      describe('.toText()', () => {
        beforeEach(() => {
          spyOn(ctrl._HCOPFileSaver, 'toText');
          ctrl.toText();
        });
        it('should exist', () => expect(ctrl.toText).toBeDefined());
        it('should call ._HCOPFileSaver.toText', () => expect(ctrl._HCOPFileSaver.toText).toHaveBeenCalled());
      });

      describe('.onReciprocalSearch()', () => {
        beforeEach(() => {
          spyOn(ctrl, 'splitQuery');
          spyOn(ctrl, 'send');
          spyOn(ctrl, 'querySpeciesSpecificOptions');
          ctrl.onReciprocalSearch('ensembl', 'ENSPTRG00000019769', 1);
        });
        it('should exist', () => expect(ctrl.onReciprocalSearch).toBeDefined());
        it('should set .query', () => expect(ctrl.query).toBe('ENSPTRG00000019769'));
        it('should set .queryTaxID', () => expect(ctrl.queryTaxID).toEqual({
          name:  'Chimp',
          value: 9598,
          filter: true,
          disabled: false
        }));
        it('should set .queryType', () => expect(ctrl.queryType).toEqual({value: 'ensembl', name: 'Ensembl Gene ID(s)'}));
        it('should set .ignoreQTypeDefaults to true', () => expect(ctrl.ignoreQtypeDefaults).toBe(true));
        it('should call .splitQuery()', ()=> expect(ctrl.splitQuery).toHaveBeenCalled());
        it('should set .tTaxIDs to 9606', () => expect(ctrl.tTaxIDs).toEqual([9606]));
        it('should call .send()', ()=> expect(ctrl.send).toHaveBeenCalled());
        it('should call .querySpeciesSpecificOptions()', ()=> expect(ctrl.querySpeciesSpecificOptions).toHaveBeenCalled());
      });

      describe('.splitQuery()', () => {
        beforeEach(() => {
          ctrl.query = 'BRAF ARAF';
          ctrl.splitQuery();
        });
        it('should exist', () => expect(ctrl.splitQuery).toBeDefined());
        it('should split multi queries', () => expect(ctrl.queries).toEqual(['BRAF', 'ARAF']))
      });

      describe('.selectComparitorTaxIDs()', () => {
        beforeEach(() => {
          ctrl.comparitors = [{
            filter: true,
            disabled: true
          },
          {
            filter: false,
            disabled: false
          },
          {
            filter: true,
            disabled: false
          },
          {
            filter: false,
            disabled: true
          }];
          ctrl.selectComparitorTaxIDs();
        });
        it('should exist', () => expect(ctrl.selectComparitorTaxIDs).toBeDefined());
        it('should set .selectedAllComparitors to true', () => expect(ctrl.selectedAllComparitors).toBe(true));
        it('should set the comparitor booloean filter settings accordingly', () => {
          expect(ctrl.comparitors[0].filter).toBe(true);
          expect(ctrl.comparitors[0].disabled).toBe(true);
          expect(ctrl.comparitors[1].filter).toBe(true);
          expect(ctrl.comparitors[1].disabled).toBe(false);
          expect(ctrl.comparitors[2].filter).toBe(true);
          expect(ctrl.comparitors[2].disabled).toBe(false);
          expect(ctrl.comparitors[3].filter).toBe(false);
          expect(ctrl.comparitors[3].disabled).toBe(true);
        });
          
      });

      describe('.deselectComparitorTaxIDs()', () => {
        beforeEach(() => {
          ctrl.comparitors = [{
            filter: true,
            disabled: true
          },
          {
            filter: false,
            disabled: false
          },
          {
            filter: true,
            disabled: false
          },
          {
            filter: false,
            disabled: true
          }];
          ctrl.deselectComparitorTaxIDs();
        });
        it('should exist', () => expect(ctrl.deselectComparitorTaxIDs).toBeDefined());
        it('should set .selectedAllComparitors to false', () => expect(ctrl.selectedAllComparitors).toBe(false));
        it('should set the comparitor booloean filter settings accordingly', () => {
          expect(ctrl.comparitors[0].filter).toBe(true);
          expect(ctrl.comparitors[0].disabled).toBe(true);
          expect(ctrl.comparitors[1].filter).toBe(false);
          expect(ctrl.comparitors[1].disabled).toBe(false);
          expect(ctrl.comparitors[2].filter).toBe(false);
          expect(ctrl.comparitors[2].disabled).toBe(false);
          expect(ctrl.comparitors[3].filter).toBe(false);
          expect(ctrl.comparitors[3].disabled).toBe(true);
        });  
      });

      describe('.selectResources()', () => {
        beforeEach(() => {
          ctrl.resources = [{
            filter: true,
            disabled: true
          },
          {
            filter: false,
            disabled: false
          },
          {
            filter: true,
            disabled: false
          },
          {
            filter: false,
            disabled: true
          }];
          ctrl.selectResources();
        });
        it('should exist', () => expect(ctrl.selectResources).toBeDefined());
        it('should set .selectedAllResources to true', () => expect(ctrl.selectedAllResources).toBe(true));
        it('should set the resources booloean filter settings accordingly', () => {
          expect(ctrl.resources[0].filter).toBe(true);
          expect(ctrl.resources[0].disabled).toBe(true);
          expect(ctrl.resources[1].filter).toBe(true);
          expect(ctrl.resources[1].disabled).toBe(false);
          expect(ctrl.resources[2].filter).toBe(true);
          expect(ctrl.resources[2].disabled).toBe(false);
          expect(ctrl.resources[3].filter).toBe(false);
          expect(ctrl.resources[3].disabled).toBe(true);
        });  
      });
      
      describe('.deselectResources()', () => {
        beforeEach(() => {
          ctrl.resources = [{
            filter: true,
            disabled: true
          },
          {
            filter: false,
            disabled: false
          },
          {
            filter: true,
            disabled: false
          },
          {
            filter: false,
            disabled: true
          }];
          ctrl.deselectResources();
        });
        it('should exist', () => expect(ctrl.deselectResources).toBeDefined());
        it('should set .selectedAllResources to false', () => expect(ctrl.selectedAllResources).toBe(false));
        it('should set the resources booloean filter settings accordingly', () => {
          expect(ctrl.resources[0].filter).toBe(true);
          expect(ctrl.resources[0].disabled).toBe(true);
          expect(ctrl.resources[1].filter).toBe(false);
          expect(ctrl.resources[1].disabled).toBe(false);
          expect(ctrl.resources[2].filter).toBe(false);
          expect(ctrl.resources[2].disabled).toBe(false);
          expect(ctrl.resources[3].filter).toBe(false);
          expect(ctrl.resources[3].disabled).toBe(true);
        });  
      });

      
      describe('.specDependentRes()', () => {
        beforeEach(() => {
          ctrl.comparitors = [{
            value: 9598,
            filter: true
          }];
          ctrl.resources = [{
            filter: false,
            disabled: true
          }];
          ctrl.speciesResRules = {
            9606: [0],
            9598: [0]
          };
        });
        it('should exist', () => expect(ctrl.specDependentRes).toBeDefined());
        
        it('should set species dependent resources for human', () => {
          ctrl.queryTaxID = {value: 9606};
          ctrl.specDependentRes();
          expect(ctrl.resources[0].filter).toBe(true);
          expect(ctrl.resources[0].disabled).toBe(false);
        });

        it('should set species dependent resources for other', () => {
          ctrl.queryTaxID = {value: 9598};
          ctrl.specDependentRes();
          expect(ctrl.resources[0].filter).toBe(true);
          expect(ctrl.resources[0].disabled).toBe(false);
        });
      });

      describe('.fileChanged()', () => {
        let eventListener, reader;
        beforeEach(() => {
          eventListener = jasmine.createSpy();
          reader = jasmine.createSpy();
          const dummyFileReader = {
            addEventListener: eventListener,
            readAsText: reader
          };
          spyOn(ctrl._$window, "FileReader").and.returnValue(dummyFileReader);
          ctrl.fileChanged(['test.txt']);
        });
        
        it('should call file reader', () => {
          expect(eventListener).toHaveBeenCalled();
          expect(ctrl._$window.FileReader).toHaveBeenCalled();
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
        const element = compile(angular.element('<hcop-form></hcop-form>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
      
  });

  describe('result.component', () => {
    beforeEach(angular.mock.module('templates'));
    beforeEach(angular.mock.module('hgnc.hcop'));
    describe('controller', () => {
      let $componentController, $rootScope, $compile, ctrl;
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
        $compile = $injector.get('$compile');
      }));

      beforeEach(() => {
        ctrl = $componentController('hcopResult');
      });

      it('should exists', () => expect(ctrl).toBeDefined());

      describe('.constructor()', () => {
        beforeEach(() => {
          spyOn(ctrl, 'predictions');
        });
        it('should have a $window', () => {
          expect(ctrl._$window.constructor.name).toBe('Window');
        });
        
        it('should have panel open set', () => expect(ctrl.panelOpen).toBeDefined());
        it('should have an array of species', () => {
          
          for (let i = 0; i < ctrl.order.length; i++) {
            expect(ctrl.order[i].name).toMatch(/\w+/);
            expect(ctrl.order[i].taxId).toMatch(/\d+/);
          }
        });
        it('should have an object of thumbnails', () => {
          for (let key in ctrl.taxIdsToImg) {
            if (ctrl.taxIdsToImg.hasOwnProperty(key)) {
              expect(key).toMatch(/\d+/);
              expect(ctrl.taxIdsToImg[key]).toMatch(/\/img\/species\/thumbnails\/species-\d+-thumbnail.png/);
            }
          }
        });
        it('should call predictions', () => {
          ctrl.$onInit();
          expect(ctrl.predictions).toHaveBeenCalled();
        });
      });

      describe('.togglePanel()',() => {
        it('should toggle boolean', () => {
          if(ctrl.panelOpen === true){
            ctrl.togglePanel();
            expect(ctrl.panelOpen).toBe(false);
          } else {
            ctrl.togglePanel();
            expect(ctrl.panelOpen).toBe(true);
          }
        });
      });

      describe('.onReciprocalSearch()',() => {
        beforeEach(() => {
          ctrl.reciprocalSearch = () => {};
          spyOn(ctrl, 'reciprocalSearch');
          spyOn(ctrl, 'predictions');
        });

        it('should call reciprocalSearch if HCOP page', () => {
          ctrl.page = 'hcop';
          ctrl.onReciprocalSearch('symbol', 'BRAF', 0);
          expect(ctrl.reciprocalSearch).toHaveBeenCalledWith({
            qtype: 'symbol',
            query: 'BRAF',
            species: 0
          });
        });

        it('should re create predictions if HCOP page', () => {
          ctrl.page = 'hcop';
          ctrl.onReciprocalSearch('symbol', 'BRAF', 0);
          expect(ctrl.predictions).toHaveBeenCalled();
        });

        it('should create a URL is not on a HCOP page', () => {
          ctrl.page = 'wibble';
          ctrl._$window = {location: {href: ''}};
          ctrl.onReciprocalSearch('symbol', 'BRAF', 0);
          expect(ctrl._$window.location.href).toBe('/tools/hcop/#!/?q=BRAF&qtype=symbol&qtax_id=9606&ttax_id=all&submit=submit');
        });
      });

      describe('.predictions()', () => {
        beforeEach(() => {
          ctrl.resources = [{
            name:   'EggNOG',
            icon:   '/img/external-resource/favicon/eggnog_favicon.png',
            logo:   '/img/external-resource/logo/eggnog_logo.png',
            value:  'eggnog',
            filter: false,
            disabled: true
          }];
          ctrl.hcop = {
            predictions: {chimp: [{
              chrom_location: "7",
              class: "Approved",
              ensembl_id: "ENSPTRG00000019769",
              evidence: [{
                source: "HomoloGene",
                url: "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              }],
              gene_name: "B-Raf proto-oncogene, serine/threonine kinase",
              gene_name_source: "VGNC",
              gene_symbol: "BRAF",
              gene_symbol_source: "VGNC",
              locus_type: "gene with protein product",
              locus_type_source: "VGNC",
              mod_id: "VGNC:14003",
              ncbi_gene_id: "463781",
              reciprocal: "/tools/hcop/#!/?q=ENSPTRG00000019769&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=submit",
              species_name: "Chimp",
              tax_id: "9598"
            }]}
          };
          ctrl.predictions();
        });
        it('should create a predictions array', () => {
          expect(ctrl.hcop.predictions).toEqual([[{
              chrom_location: "7",
              class: "Approved",
              ensembl_id: "ENSPTRG00000019769",
              evidence: [{
                source: "HomoloGene",
                url: "https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?cmd=Retrieve&db=homologene&dopt=HomoloGene&list_uids=3197"
              }],
              gene_name: "B-Raf proto-oncogene, serine/threonine kinase",
              gene_name_source: "VGNC",
              gene_symbol: "BRAF",
              gene_symbol_source: "VGNC",
              locus_type: "gene with protein product",
              locus_type_source: "VGNC",
              mod_id: "VGNC:14003",
              ncbi_gene_id: "463781",
              reciprocal: "/tools/hcop/#!/?q=ENSPTRG00000019769&qtype=ensembl&qtax_id=9598&ttax_id=9606&submit=submit",
              species_name: "Chimp",
              tax_id: "9598"
            }]]);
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
        const element = compile(angular.element('<hcop-result></hcop-result>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });

  });

  describe('prediction.component', () => {
    beforeEach(angular.mock.module('templates'));
    beforeEach(angular.mock.module('hgnc.hcop'));
    describe('controller', () => {
      let $componentController, $rootScope, $compile, ctrl;
      beforeEach(angular.mock.inject(($injector) => {
        $componentController = $injector.get('$componentController');
        $rootScope = $injector.get('$rootScope');
        $compile = $injector.get('$compile');
      }));

      beforeEach(() => {
        ctrl = $componentController('hcopPrediction');
      });

      it('should exists', () => expect(ctrl).toBeDefined());

      describe('.constructor()', () => {
        it('should store $sce', () => expect(ctrl._$sce).toBeDefined());
        it('should define .trusted', () => expect(ctrl.trusted).toBeDefined());
        it('should have an object of logos', () => {
          for (let key in ctrl.evidenceSourceToLogo) {
            if (ctrl.evidenceSourceToLogo.hasOwnProperty(key)) {
              expect(ctrl.evidenceSourceToLogo[key]).toMatch(/\/img\/external-resource\/logo\/.+_logo.png/);
            }
          }
        });
        it('should have an object of thumbnails', () => {
          for (let key in ctrl.taxIdsToImg) {
            if (ctrl.taxIdsToImg.hasOwnProperty(key)) {
              expect(key).toMatch(/\d+/);
              expect(ctrl.taxIdsToImg[key]).toMatch(/\/img\/species\/thumbnails\/species-\d+-thumbnail.png/);
            }
          }
        });
        it('should have an object of favicons', () => {
          for (let key in ctrl.evidenceSourceToFavicon) {
            if (ctrl.evidenceSourceToFavicon.hasOwnProperty(key)) {
              expect(ctrl.evidenceSourceToFavicon[key]).toMatch(/\/img\/external-resource\/favicon\/\w+_favicon.png/);
            }
          }
        });
        it('should have an object for species order', () => {
          for (let key in ctrl.speciesOrder) {
            if (ctrl.speciesOrder.hasOwnProperty(key)) {
              expect(key).toMatch(/^\d+$/);
              expect(ctrl.speciesOrder[key]).toMatch(/\d+/);
            }
          }
        });
      });

      describe('.evidencePopover()', () => {
        let tag;
        beforeEach(() => {
          tag = ctrl.evidencePopover('HGNC');
        });
        it('should return an img tag', () => {
          expect(tag.$$unwrapTrustedValue()).toBe('<img src="/img/hgnc/logo/hgnc_logo.png" alt="HGNC" height="60" width="145">');
        });
      });

      describe('.reciprocolPopover()', () => {
        it('should return reciprocal help text', () => {
          const html = ctrl.reciprocolPopover();
          expect(html.constructor.name).toBe('TrustedValueHolderType');
        });
      });

      describe('.doReciprocalSearch()', () => {
        beforeEach(() => {
          ctrl.reciprocalSearch = () => {};
          spyOn(ctrl,'reciprocalSearch');
        });
        it('should call .reciprocalSearch() if ensembl_id', () => {
          ctrl.prediction = {
            tax_id: 9598,
            ensembl_id: 'ENSG00000157764'
          };
          ctrl.doReciprocalSearch();
          expect(ctrl.reciprocalSearch).toHaveBeenCalledWith({
            qtype: 'ensembl',
            query: 'ENSG00000157764',
            species: 1
          });
        });

        it('should call .reciprocalSearch() if ncbi_gene_id', () => {
          ctrl.prediction = {
            tax_id: 9598,
            ncbi_gene_id: '693'
          };
          ctrl.doReciprocalSearch();
          expect(ctrl.reciprocalSearch).toHaveBeenCalledWith({
            qtype: 'egene',
            query: '693',
            species: 1
          });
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
        const element = compile(angular.element('<hcop-prediction></hcop-prediction>'))(scope);
        scope.$digest();
        expect(element.children()[0]).toBeDefined();
      });
    });
  });
});