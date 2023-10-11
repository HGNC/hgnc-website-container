import $ from "jquery";

class HCOPFormCtrl {
  constructor(
    $scope,
    $window,
    $location,
    $log,
    $sce,
    $exceptionHandler,
    $queueFactory,
    HCOP,
    Modernizr,
    HCOPFileSaver
  ) {
    "ngInject";

    this._$scope = $scope;
    this._$window = $window;
    this._$location = $location;
    // this._$location.replace();
    this._$exceptionHandler = $exceptionHandler;
    this._$sce = $sce;
    this._HCOPService = HCOP;
    this._HCOPFileSaver = HCOPFileSaver;

    this.complete = { isComplete: false };
    this.browser = {
      supportsFileReading: Modernizr.filereader
    };

    this.querySpecies = [
      {
        name: "Human",
        value: 9606,
        filter: true,
        disabled: true
      },
      {
        name: "Chimp",
        value: 9598,
        filter: true,
        disabled: false
      },
      {
        name: "Macaque",
        value: 9544,
        filter: true,
        disabled: false
      },
      {
        name: "Mouse",
        value: 10090,
        filter: true,
        disabled: false
      },
      {
        name: "Rat",
        value: 10116,
        filter: true,
        disabled: false
      },
      {
        name: "Dog",
        value: 9615,
        filter: true,
        disabled: false
      },
      {
        name: "Cat",
        value: 9685,
        filter: true,
        disabled: false
      },
      {
        name: "Horse",
        value: 9796,
        filter: true,
        disabled: false
      },
      {
        name: "Cattle",
        value: 9913,
        filter: true,
        disabled: false
      },
      {
        name: "Pig",
        value: 9823,
        filter: true,
        disabled: false
      },
      {
        name: "Opossum",
        value: 13616,
        filter: true,
        disabled: false
      },
      {
        name: "Platypus",
        value: 9258,
        filter: true,
        disabled: false
      },
      {
        name: "Chicken",
        value: 9031,
        filter: true,
        disabled: false
      },
      {
        name: "Anole lizard",
        value: 28377,
        filter: true,
        disabled: false
      },
      {
        name: "Xenopus",
        value: 8364,
        filter: true,
        disabled: false
      },
      {
        name: "Zebrafish",
        value: 7955,
        filter: true,
        disabled: false
      },
      {
        name: "C.elegans",
        value: 6239,
        filter: true,
        disabled: false
      },
      {
        name: "Fruitfly",
        value: 7227,
        filter: true,
        disabled: false
      },
      {
        name: "S.cerevisiae",
        value: 4932,
        filter: true,
        disabled: false
      },
      {
        name: "S.pombe",
        value: 284812,
        filter: true,
        disabled: false
      }
    ];

    this.resources = [
      {
        name: "EggNOG",
        icon: "/img/external-resource/favicon/eggnog_favicon.png",
        logo: "/img/external-resource/logo/eggnog_logo.png",
        value: "eggnog",
        filter: false,
        disabled: true
      },
      {
        name: "Ensembl",
        icon: "/img/external-resource/favicon/ensembl_favicon.png",
        logo: "/img/external-resource/logo/ensembl_logo.png",
        value: "ensembl",
        filter: false,
        disabled: true
      },
      {
        name: "HGNC",
        icon: "/img/hgnc/favicon/hgnc_favicon.png",
        logo: "/img/hgnc/logo/hgnc_logo.png",
        value: "hgnc",
        filter: false,
        disabled: true
      },
      {
        name: "HomoloGene",
        icon: "/img/external-resource/favicon/homologene_favicon.png",
        logo: "/img/external-resource/logo/homologene_logo.png",
        value: "homologene",
        filter: false,
        disabled: true
      },
      {
        name: "Inparanoid",
        icon: "/img/external-resource/favicon/inparanoid_favicon.png",
        logo: "/img/external-resource/logo/inparanoid_logo.png",
        value: "inparanoid",
        filter: false,
        disabled: true
      },
      {
        name: "OMA",
        icon: "/img/external-resource/favicon/oma_favicon.png",
        logo: "/img/external-resource/logo/oma_logo.png",
        value: "oma",
        filter: false,
        disabled: true
      },
      {
        name: "OrthoDB",
        icon: "/img/external-resource/favicon/orthodb_favicon.png",
        logo: "/img/external-resource/logo/orthodb_logo.png",
        value: "orthodb",
        filter: false,
        disabled: true
      },
      {
        name: "OrthoMCL",
        icon: "/img/external-resource/favicon/orthomcl_favicon.png",
        logo: "/img/external-resource/logo/orthomcl_logo.png",
        value: "orthomcl",
        filter: false,
        disabled: true
      },
      {
        name: "NCBI",
        icon: "/img/external-resource/favicon/ncbi_favicon.png",
        logo: "/img/external-resource/logo/ncbi_logo.png",
        value: "ncbi",
        filter: false,
        disabled: true
      },
      {
        name: "Panther",
        icon: "/img/external-resource/favicon/panther_favicon.png",
        logo: "/img/external-resource/logo/panther_logo.png",
        value: "panther",
        filter: false,
        disabled: true
      },
      {
        name: "PomBase",
        icon: "/img/external-resource/favicon/pombase_favicon.png",
        logo: "/img/external-resource/logo/pombase_logo.png",
        value: "pombase",
        filter: false,
        disabled: true
      },
      {
        name: "PhylomeDB",
        icon: "/img/external-resource/favicon/phylomedb_favicon.png",
        logo: "/img/external-resource/logo/phylomedb_logo.png",
        value: "phylomedb",
        filter: false,
        disabled: true
      },
      {
        name: "Treefam",
        icon: "/img/external-resource/favicon/treefam_favicon.png",
        logo: "/img/external-resource/logo/treefam_logo.png",
        value: "treefam",
        filter: false,
        disabled: true
      },
      {
        name: "ZFIN",
        icon: "/img/external-resource/favicon/zfin_favicon.png",
        logo: "/img/external-resource/logo/zfin_logo.png",
        value: "zfin",
        filter: false,
        disabled: true
      }
    ];

    this.queryTypesArchive = {
      9606: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "hgnc", name: "HGNC ID(s)" }
      ], //Human
      9598: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Chimp
      9544: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Macaque
      10090: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "mgi", name: "MGI ID(s)" }
      ], //Mouse
      10116: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "rgd", name: "RGD ID(s)" }
      ], //Rat
      9615: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Dog
      9685: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Cat
      9796: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Horse
      9913: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "bgd", name: "BGD ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Cattle
      9823: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "vgnc", name: "VGNC ID(s)" }
      ], //Pig
      13616: [
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" }
      ], //Opossum
      9258: [
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" }
      ], //Platypus
      9031: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "cgnc", name: "CGNC ID(s)" }
      ], //Chicken
      28377: [
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" }
      ], //Anole lizard
      8364: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "xenbase", name: "XENBASE ID(s)" }
      ], //Xenopus
      7955: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "zfin", name: "ZFIN ID(s)" }
      ], //Zebrafish
      6239: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "wormbase", name: "WormBase ID(s)" }
      ], //Nematode
      7227: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "flybase", name: "FlyBase ID(s)" }
      ], //Fruitfly
      4932: [
        { value: "symbol", name: "Approved symbol(s)" },
        { value: "name", name: "Approved name contains" },
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "egene", name: "NCBI Gene ID(s)" },
        { value: "sgd", name: "SGD ID(s)" }
      ], //Yeast
      284812: [
        { value: "ensembl", name: "Ensembl Gene ID(s)" },
        { value: "pombase", name: "PomBase ID(s)" }
      ] //s.pombe
    };

    this.speciesResRules = {
      9598: [0, 1, 3, 4, 5, 6, 8, 9, 11, 12], //Chimp
      9544: [0, 1, 3, 4, 5, 6, 8, 9, 11, 12], //Macaque
      10090: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12], //Mouse
      10116: [0, 1, 3, 4, 5, 6, 8, 9, 11, 12], //Rat
      9615: [0, 1, 3, 4, 5, 6, 7, 8, 9, 11, 12], //Dog
      9685: [0, 1, 4, 5, 6, 8, 9], //Cat
      9796: [1, 4, 5, 6, 8, 9, 12], //Horse
      9913: [0, 1, 3, 4, 5, 6, 8, 9, 11, 12], //Cattle
      9823: [0, 1, 4, 5, 6, 8, 9, 12], //Pig
      13616: [0, 1, 4, 5, 6, 8, 9, 11, 12], //Opossum
      9258: [0, 1, 4, 5, 6, 8, 9, 11, 12], //Platypus
      9031: [0, 1, 3, 4, 5, 6, 7, 8, 9, 11, 12], //Chicken
      28377: [0, 1, 4, 5, 6, 7, 8, 9, 12], //Anole lizard
      8364: [0, 1, 3, 4, 5, 6, 7, 8, 9, 11, 12], //Xenopus
      7955: [0, 1, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13], //Zebrafish
      6239: [0, 1, 3, 4, 5, 6, 7, 9, 11, 12], //Nematode
      7227: [0, 1, 3, 4, 5, 6, 7, 9, 11, 12], //Fruitfly
      4932: [0, 1, 3, 4, 5, 6, 7, 9, 11, 12], //Yeast
      284812: [0, 1, 3, 4, 5, 6, 7, 9, 10, 11] //S.Pombe
    };

    this.queryTaxID = this.querySpecies[0];

    this.queryType = this.queryTypesArchive[this.queryTaxID.value][0];
    this.selectedAllComparitors = true;
    this.selectedAllResources = true;
    this.outputType = "html";
    this.queries = [];
    this.tTaxIDs = ["all"];
    this.ignoreQtypeDefaults = false;

    this.reportQueue = $queueFactory(6, true);
    this.symbolQueue = $queueFactory(6, true);
    this.nameQueue = $queueFactory(6, true);

    this.$onInit = () => {
      this.querySpeciesSpecificOptions(this.queryTaxID);
      this.parseURLQuery();
    };

    $scope.$watch(
      () => this._$location.search(),
      (a, b) => {
        if (a.hasOwnProperty("q") && JSON.stringify(a) !== JSON.stringify(b)) {
          this.querySpeciesSpecificOptions(this.queryTaxID);
          this.parseURLQuery();
        }
      }
    );
  }

  parseURLQuery() {
    if (
      this._$location.search().q &&
      this._$location.search().qtype &&
      this._$location.search().qtax_id &&
      this._$location.search().ttax_id &&
      this._$location.search().submit
    ) {
      let i;
      for (i = 0; i < this.querySpecies.length; i++) {
        if (
          this.querySpecies[i].value ===
          parseInt(this._$location.search().qtax_id)
        ) {
          this.queryTaxID = this.querySpecies[i];
          break;
        }
      }

      this.query = this._$location.search().q;
      this.splitQuery();
      this.tTaxIDs = this._$location.search().ttax_id;
      if (this.tTaxIDs.constructor !== Array) {
        this.tTaxIDs = [this.tTaxIDs];
      }

      const qtypes = this.queryTypesArchive[this._$location.search().qtax_id];
      for (i = 0; i < qtypes.length; i++) {
        if (qtypes[i].value === this._$location.search().qtype) {
          this.queryType = qtypes[i];
          break;
        }
      }
      this.queryTypes = qtypes;
      this.send();
    }
  }

  querySpeciesSpecificOptions(querySpecies) {
    if (querySpecies.value === 9606) {
      this.comparitors = this.querySpecies.slice();
      this.comparitors.shift();
    } else {
      this.comparitors = [this.querySpecies[0]];
    }
    this.specDependentRes();
    if (!this.ignoreQtypeDefaults) {
      this.queryType = this.queryTypesArchive[this.queryTaxID.value][0];
      this.ignoreQtypeDefaults = false;
    }
    this.queryTypes = this.queryTypesArchive[this.queryTaxID.value];
    this.comparitorSpeciesSpecificOptions();
  }

  comparitorSpeciesSpecificOptions() {
    this.specDependentRes();
    this.tTaxIDs = [];
    for (let i = 0; i < this.comparitors.length; i++) {
      if (this.comparitors[i].filter) {
        this.tTaxIDs.push(this.comparitors[i].value);
      }
    }
  }

  submitReportQueue(params) {
    const ctrl = this;
    ctrl.reportQueue.enqueue(
      function(params) {
        let thisDataSet = this.dataset;
        let thisComplete = this.complete;
        return ctrl._HCOPService
          .getResult(params)
          .then(response => {
            thisDataSet[params.query].data = response;
            Object.values(thisDataSet).every(value => {
              thisComplete.isComplete =
                typeof value.data !== "undefined" ? true : false;
              return thisComplete.isComplete;
            });
          })
          .catch(error => {
            const err = ctrl._$sce.trustAsHtml(error.data);
            thisDataSet[params.query].data = { error: err };
          });
      },
      {
        dataset: this.dataset,
        complete: this.complete
      },
      [params]
    );
  }

  onSubmit() {
    this._$location.replace();
    this._$location.url("");
    this.send();
  }

  send() {
    this.dataset = {};
    this.complete.isComplete = false;
    let counter = 0;
    let params;
    const symbols = {};
    const names = {};

    if (this.queryType.value === "name") {
      for (let i = 0; i < this.queries.length; i++) {
        names[this.queries[i]] = { index: i, data: undefined };
        params = {
          query: this.queries[i],
          qTaxID: this.queryTaxID.value
        };
        const ctrl = this;
        const query = this.queries[i];
        this.nameQueue.enqueue(
          function(params) {
            return ctrl._HCOPService
              .getMatchingNames(params)
              .then(data => {
                for (let j = 0; j < data.length; j++) {
                  ctrl.dataset[data[j]] = { index: counter, data: undefined };
                  counter++;
                  const qparams = {
                    query: data[j],
                    qType: ctrl.queryType.value,
                    qTaxID: ctrl.queryTaxID.value,
                    tTaxIDs: ctrl.tTaxIDs
                  };
                  ctrl.submitReportQueue(qparams);
                }
              })
              .catch(error => {
                const err = ctrl._$sce.trustAsHtml(
                  error.data.replace(/%25/g, "*")
                );
                ctrl.dataset[query] = { data: { error: err } };
              });
          },
          {},
          [params]
        );
      }
    } else {
      for (let i = 0; i < this.queries.length; i++) {
        if (this.queries[i].match(/\*|%|_/)) {
          if (this.queryType.value === "symbol") {
            symbols[this.queries[i]] = { index: i, data: undefined };
            params = {
              query: this.queries[i],
              qTaxID: this.queryTaxID.value
            };
            const ctrl = this;
            const query = this.queries[i];
            this.symbolQueue.enqueue(
              function(params) {
                return ctrl._HCOPService
                  .getMatchingSymbols(params)
                  .then(data => {
                    for (let j = 0; j < data.length; j++) {
                      ctrl.dataset[data[j]] = {
                        index: counter,
                        data: undefined
                      };
                      counter++;
                      const qparams = {
                        query: data[j],
                        qType: ctrl.queryType.value,
                        qTaxID: ctrl.queryTaxID.value,
                        tTaxIDs: ctrl.tTaxIDs
                      };
                      ctrl.submitReportQueue(qparams);
                    }
                  })
                  .catch(error => {
                    const err = ctrl._$sce.trustAsHtml(
                      error.data.replace(/%25/g, "*")
                    );
                    ctrl.dataset[query] = { data: { error: err } };
                  });
              },
              {},
              [params]
            );
          } else {
            const err = this._$sce.trustAsHtml(
              "Wildcards cannot be used if the query type is not a an approved symbol"
            );
            this.dataset[this.queries[i]] = { data: { error: err } };
          }
        } else {
          if (this.dataset[this.queries[i]]) {
            continue;
          }
          this.dataset[this.queries[i]] = { index: counter, data: undefined };
          counter++;
          params = {
            query: this.queries[i],
            qType: this.queryType.value,
            qTaxID: this.queryTaxID.value,
            tTaxIDs: this.tTaxIDs
          };
          this.submitReportQueue(params);
        }
      }
    }
  }

  toJSON() {
    this._HCOPFileSaver.toJSON(this.dataset);
  }

  toText() {
    this._HCOPFileSaver.toText(this.dataset);
  }

  onReciprocalSearch(qtype, query, species) {
    this.query = query;
    this.queryTaxID = this.querySpecies[species];

    const queryTypes = this.queryTypesArchive[this.queryTaxID.value];
    for (let i = 0; i < queryTypes.length; i++) {
      if (queryTypes[i].value === qtype) {
        this.queryType = queryTypes[i];
        break;
      }
    }
    this.ignoreQtypeDefaults = true;
    this.splitQuery();
    this.tTaxIDs = [9606];
    this._$location.replace();
    this._$location.url("");
    this.send();
    this.querySpeciesSpecificOptions(this.queryTaxID);
  }

  splitQuery() {
    this.queries = [];
    if (this.query) {
      $("input[type='file']").val(null);
      let queryStr = this.query.replace(/^\s+|\s+$/gm, "");
      this.queries = queryStr.replace(/,\s*|\s+/g, " ").split(" ");
    }
  }

  selectComparitorTaxIDs() {
    for (let i = 0; i < this.comparitors.length; i++) {
      if (this.comparitors[i].disabled === false) {
        this.comparitors[i].filter = true;
      }
    }
    this.selectedAllComparitors = true;
  }

  deselectComparitorTaxIDs() {
    for (let i = 0; i < this.comparitors.length; i++) {
      if (this.comparitors[i].disabled === false) {
        this.comparitors[i].filter = false;
      }
    }
    this.selectedAllComparitors = false;
  }

  selectResources() {
    for (let i = 0; i < this.resources.length; i++) {
      if (this.resources[i].disabled === false) {
        this.resources[i].filter = true;
      }
    }
    this.selectedAllResources = true;
  }

  deselectResources() {
    for (let i = 0; i < this.resources.length; i++) {
      if (this.resources[i].disabled === false) {
        this.resources[i].filter = false;
      }
    }
    this.selectedAllResources = false;
  }

  specDependentRes() {
    const queryTaxID = this.queryTaxID.value;
    for (let i = 0; i < this.resources.length; i++) {
      this.resources[i].filter = false;
      this.resources[i].disabled = true;
    }
    if (queryTaxID === 9606) {
      for (let i = 0; i < this.comparitors.length; i++) {
        if (this.comparitors[i].filter === true) {
          for (
            let j = 0;
            j < this.speciesResRules[this.comparitors[i].value].length;
            j++
          ) {
            this.resources[
              this.speciesResRules[this.comparitors[i].value][j]
            ].filter = true;
            this.resources[
              this.speciesResRules[this.comparitors[i].value][j]
            ].disabled = false;
          }
        } else {
          continue;
        }
      }
    } else {
      for (let i = 0; i < this.speciesResRules[queryTaxID].length; i++) {
        this.resources[this.speciesResRules[queryTaxID][i]].filter = true;
        this.resources[this.speciesResRules[queryTaxID][i]].disabled = false;
      }
    }
  }

  fileChanged(files) {
    const reader = new this._$window.FileReader();
    reader.addEventListener("load", event => {
      // The file's text will be printed here
      let queryStr = event.target.result;
      if (!queryStr) return;
      queryStr = queryStr.replace(/^\s+|\s+$/gm, "");
      this._$scope.$apply(() => {
        this.queries = queryStr.replace(/,\s*|\s+/g, " ").split(" ");
      });
    });
    reader.readAsText(files[0]);
  }
}

const Form = {
  templateUrl: "hcop/form/form.html",
  controllerAs: "ctrl",
  controller: HCOPFormCtrl
};

export default Form;
