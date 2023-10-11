import angular from 'angular';
import 'angular-mocks';
import './../../main';
import './../config/app.constants';
import './../config/app.config';
import './../config/app.templates';
import './../components';
import './index.js';

describe('Download files', () => {
  describe('Service', () => {
    let Service, $httpBackend, $q, $http, expData;

    beforeEach(angular.mock.module('hgnc.downloadFiles'));

    beforeEach(angular.mock.inject((DownloadFiles, _$httpBackend_, _$q_, _$http_) => {
      Service = DownloadFiles;
      $httpBackend = _$httpBackend_;
      $q = _$q_;
      $http = _$http_;
    }));

    beforeEach(() => {
      expData = {
          date: "02/12/16 05:03:49",
          groups: [
            {
              types: [
                {
                  count: 19045,
                  type: "gene with protein product"
                }
              ],
              group: "protein-coding gene",
              count: 19045
            },
            {
              types: [
                {
                  count: 4,
                  type: "RNA, Y"
                },
                {
                  count: 124,
                  type: "RNA, cluster"
                },
                {
                  count: 2987,
                  type: "RNA, long non-coding"
                },
                {
                  count: 1878,
                  type: "RNA, micro"
                },
                {
                  count: 3,
                  type: "RNA, misc"
                },
                {
                  count: 39,
                  type: "RNA, ribosomal"
                },
                {
                  count: 3,
                  type: "RNA, small cytoplasmic"
                },
                {
                  count: 65,
                  type: "RNA, small nuclear"
                },
                {
                  count: 567,
                  type: "RNA, small nucleolar"
                },
                {
                  count: 637,
                  type: "RNA, transfer"
                },
                {
                  count: 4,
                  type: "RNA, vault"
                }
              ],
              group: "non-coding RNA",
              count: 6311
            },
            {
              types: [
                {
                  count: 580,
                  type: "phenotype only"
                }
              ],
              group: "phenotype",
              count: 580
            },
            {
              types: [
                {
                  count: 35,
                  type: "T cell receptor pseudogene"
                },
                {
                  count: 203,
                  type: "immunoglobulin pseudogene"
                },
                {
                  count: 12824,
                  type: "pseudogene"
                }
              ],
              group: "pseudogene",
              count: 13062
            },
            {
              types: [
                {
                  count: 208,
                  type: "T cell receptor gene"
                },
                {
                  count: 27,
                  type: "complex locus constituent"
                },
                {
                  count: 99,
                  type: "endogenous retrovirus"
                },
                {
                  count: 117,
                  type: "fragile site"
                },
                {
                  count: 228,
                  type: "immunoglobulin gene"
                },
                {
                  count: 114,
                  type: "readthrough"
                },
                {
                  count: 42,
                  type: "region"
                },
                {
                  count: 4,
                  type: "transposable element"
                },
                {
                  count: 318,
                  type: "unknown"
                },
                {
                  count: 8,
                  type: "virus integration site"
                }
              ],
              group: "other",
              count: 1204
            }
          ],
          total: 40202
        };
    });

    it('should exist', () => expect(Service).toBeDefined());
    
    describe('.constructor()', () => {
      it('should have a $q', () => expect(Service._$q).toBe($q));
      it('should have a $http', () => expect(Service._$http).toBe($http));
    });

    describe('.getTotalStats()', () => {
      it('should exist', () => expect(Service.getTotalStats).toBeDefined());
      it('should GET stats', () => {
        let obs;
        Service.getTotalStats().then((res) => obs = res).catch((error) => console.error(error));
        $httpBackend.when('GET','/cgi-bin/statistics/symbol-reports-by-chromosome').respond(200, expData);
        $httpBackend.flush();
        expect(obs).toEqual(expData);
      });
      it('should throw an error if problem found', () => {
        let obs, error;
        const chr = 'X', expError = 'TEST';
        Service.getTotalStats(chr).then((res) => obs = res).catch(($errorQ) => error = $errorQ.statusText);
        $httpBackend.when('GET','/cgi-bin/statistics/symbol-reports-by-chromosome').respond(500, null, null, expError);
        $httpBackend.flush();
        expect(error).toBe(expError);
      });
    });

    describe('.getAltLociStats()', () => {
      it('should exist', () => expect(Service.getAltLociStats).toBeDefined());
      it('should GET stats', () => {
        let obs;
        const chr = 'X';
        Service.getAltLociStats(chr).then((res) => obs = res).catch((error) => console.error(error));
        $httpBackend.when('GET',`/cgi-bin/statistics/symbol-reports-by-chromosome?ref-type=alt&chr=${chr}`).respond(200, expData);
        $httpBackend.flush();
        expect(obs).toEqual(expData);
      });
      it('should throw an error if problem found', () => {
        let obs, error;
        const chr = 'X', expError = 'TEST';
        Service.getAltLociStats(chr).then((res) => obs = res).catch(($errorQ) => error = $errorQ.statusText);
        $httpBackend.when('GET',`/cgi-bin/statistics/symbol-reports-by-chromosome?ref-type=alt&chr=${chr}`).respond(500, null, null, expError);
        $httpBackend.flush();
        expect(error).toBe(expError);
      });
    });

    describe('.getReferenceStats()', () => {
      it('should exist', () => expect(Service.getReferenceStats).toBeDefined());
      it('should GET stats', () => {
        let obs;
        const chr = 'X';
        Service.getReferenceStats(chr).then((res) => obs = res).catch((error) => console.error(error));
        $httpBackend.when('GET',`/cgi-bin/statistics/symbol-reports-by-chromosome?ref-type=reference&chr=${chr}`).respond(200, expData);
        $httpBackend.flush();
        expect(obs).toEqual(expData);
      });
      it('should throw an error if problem found', () => {
        let obs, error;
        const chr = 'X', expError = 'TEST';
        Service.getReferenceStats(chr).then((res) => obs = res).catch(($errorQ) => error = $errorQ.statusText);
        $httpBackend.when('GET',`/cgi-bin/statistics/symbol-reports-by-chromosome?ref-type=reference&chr=${chr}`).respond(500, null, null, expError);
        $httpBackend.flush();
        expect(error).toBe(expError);
      });
    });
  });

  describe('Controller', () => {
    let $controller, $window, $exceptionHandler, $q, scope, Ctrl, DownloadFiles;
    
    beforeEach(angular.mock.module('hgnc.downloadFiles'));

    beforeEach(angular.mock.inject((_DownloadFiles_, _$rootScope_, _$controller_, _$window_, _$exceptionHandler_, _$q_) => {
      DownloadFiles = _DownloadFiles_;
      $controller = _$controller_;
      $window = _$window_;
      $exceptionHandler = _$exceptionHandler_;
      $q = _$q_;
      scope = _$rootScope_.$new();

      const deferredAlt = $q.defer();
      deferredAlt.resolve({
        date: "02/12/16 05:03:49",
        groups: [{
          types: [{
            count: 13,
            type: "gene with protein product"
          }],
          group: "protein-coding gene",
          count: 13
        }],
        total: 1
      });
      const deferredRef = $q.defer();
      deferredRef.resolve({
        date: "02/12/16 05:03:49",
        groups: [{
          types: [{
            count: 13,
            type: "gene with protein product"
          }],
          group: "protein-coding gene",
          count: 13
        }],
        total: 1
      });
      spyOn(DownloadFiles, 'getAltLociStats').and.returnValue(deferredAlt.promise);
      spyOn(DownloadFiles, 'getReferenceStats').and.returnValue(deferredRef.promise);
    }));

    beforeEach(function() {
      Ctrl = $controller('DownloadFilesCtrl', { $scope: scope });
      //spyOn(Ctrl, 'updateStats');
    });

    it('should exist', () => expect(Ctrl).toBeDefined());

    describe('.constructor()', () => {
      it('should have Ctrl.chr set to all', () => expect(Ctrl.chr).toBe('all'));
      it('should have the DownloadFile service', () => expect(Ctrl._DownloadFiles).toBeDefined());
      it('should have a $window', () => expect(Ctrl._$window).toBe($window));
      it('should have a $exceptionHandler', () => expect(Ctrl._$exceptionHandler).toBe($exceptionHandler));
      it('should have called .updateStats()', () => {
        expect(Ctrl._untouched).toBe(false);
      });

    });

    describe('._setChrDependentAttributes()', () => {
      it('should exist', () => expect(Ctrl._setChrDependentAttributes).toBeDefined());
      it('should set the correct file names based on the chromosome', () => {
        const chrs = ['1','11', '22', 'X', 'Y'];
        for (let i=0; i < chrs.length; i++){
          Ctrl._setChrDependentAttributes(chrs[i]);
          expect(Ctrl.statTitle).toBe(`for chromosome ${chrs[i]}`);
          expect(Ctrl.nonAltLociFile).toBe(`non_alt_loci_set_chr_${chrs[i]}`);
          expect(Ctrl.altLociFile).toBe(`alternative_loci_chr_${chrs[i]}`);
        }
        Ctrl._setChrDependentAttributes('MT');
        expect(Ctrl.statTitle).toBe('for the mitochodria');
        Ctrl._setChrDependentAttributes();
        expect(Ctrl.statTitle).toBe('');
        expect(Ctrl.nonAltLociFile).toBe('non_alt_loci_set');
        expect(Ctrl.altLociFile).toBe('alternative_loci_set');
      });
    });

    describe('._setReferenceStats()', () => {
      it('should exist', () => expect(Ctrl._setReferenceStats).toBeDefined());
      
      it('should set the file names for the reference groups and types for all chromosomes', () => {
        Ctrl._setReferenceStats('all');
        scope.$apply();
        expect(Ctrl.referenceStats.groups[0].file).toBe('protein-coding_gene');
        expect(Ctrl.referenceStats.groups[0].types[0].file).toBe('gene_with_protein_product');
      });

      it('should set the file names for the reference groups and types for a chromosome', () => {
        Ctrl._setReferenceStats('9');
        scope.$apply();
        expect(Ctrl.referenceStats.groups[0].file).toBe('protein-coding_gene_chr_9');
        expect(Ctrl.referenceStats.groups[0].types[0].file).toBe('gene_with_protein_product_chr_9');
      });
  
      it('should throw if no results are found', () => {
        const deferredRef = $q.defer();
        deferredRef.resolve({
          date: "02/12/16 05:03:49",
          groups: [],
          total: 0
        });
        
        const deferredAlt = $q.defer();
        deferredAlt.resolve({
          date: "02/12/16 05:03:49",
          groups: [{
            types: [{
              count: 13,
              type: "gene with protein product"
            }],
            group: "protein-coding gene",
            count: 13
          }],
          total: 1
        });

        const EmptyService = {
          getAltLociStats: () => deferredAlt.promise,
          getReferenceStats: () => deferredRef.promise
        };

        Ctrl._DownloadFiles = EmptyService;
        const f = () => {
          Ctrl._setReferenceStats(99);
          scope.$apply();
        };
        expect(f).toThrowError('No results found!');
      });

    });

    describe('._setAltLociStats()', () => {
      it('should exist', () => expect(Ctrl._setAltLociStats).toBeDefined());
      it('should set the file names for the reference groups and types for all chromosomes', () => {
        Ctrl._setAltLociStats('all');
        scope.$apply();
        expect(Ctrl.altLociStats.groups[0].file).toBe('protein-coding_gene_alt_loci');
        expect(Ctrl.altLociStats.groups[0].types[0].file).toBe('gene_with_protein_product_alt_loci');
      });
      it('should set the file names for the reference groups and types for a chromosome', () => {
        Ctrl._setAltLociStats('9');
        scope.$apply();
        expect(Ctrl.altLociStats.groups[0].file).toBe('protein-coding_gene_alt_loci_chr_9');
        expect(Ctrl.altLociStats.groups[0].types[0].file).toBe('gene_with_protein_product_alt_loci_chr_9');
      });
      it('should throw if no results are found', () => {
        const deferredRef = $q.defer();
        deferredRef.resolve({
          date: "02/12/16 05:03:49",
          groups: [{
            types: [{
              count: 13,
              type: "gene with protein product"
            }],
            group: "protein-coding gene",
            count: 13
          }],
          total: 1
        });
        
        const deferredAlt = $q.defer();
        deferredAlt.resolve({
          date: "02/12/16 05:03:49",
          groups: [],
          total: 0
        });

        const EmptyService = {
          getAltLociStats: () => deferredAlt.promise,
          getReferenceStats: () => deferredRef.promise
        };

        Ctrl._DownloadFiles = EmptyService;
        const f = () => {
          Ctrl._setAltLociStats(99);
          scope.$apply();
        };
        expect(f).toThrowError('No results found!');
      });
    });

    describe('.updateStats()', () => {
      it('should exist', () => expect(Ctrl.updateStats).toBeDefined());
      it('should be called', () => {
        spyOn(Ctrl, 'updateStats');
        Ctrl.updateStats();
        scope.$apply();
        expect(Ctrl.updateStats).toHaveBeenCalled();
      });
    });

  });
});