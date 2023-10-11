class ResultCtrl {
  constructor($window) {
    "ngInject";

    this._$window = $window;

    this.panelOpen = typeof this.defaultClosed === "undefined" ? true : false;

    this.order = [
      { name: "human", taxId: 9606 },
      { name: "chimp", taxId: 9598 },
      { name: "macaque", taxId: 9544 },
      { name: "mouse", taxId: 10090 },
      { name: "rat", taxId: 10116 },
      { name: "dog", taxId: 9615 },
      { name: "cat", taxId: 9685 },
      { name: "horse", taxId: 9796 },
      { name: "cattle", taxId: 9913 },
      { name: "pig", taxId: 9823 },
      { name: "opossum", taxId: 13616 },
      { name: "platypus", taxId: 9258 },
      { name: "chicken", taxId: 9031 },
      { name: "anole_lizard", taxId: 28377 },
      { name: "xenopus", taxId: 8364 },
      { name: "zebrafish", taxId: 7955 },
      { name: "c_elegans", taxId: 6239 },
      { name: "drosophila", taxId: 7227 },
      { name: "s_cerevisiae", taxId: 4932 },
      { name: "s_pombe", taxId: 284812 }
    ];

    this.taxIdsToImg = {
      4932: "/img/species/thumbnails/species-4932-thumbnail.png",
      6239: "/img/species/thumbnails/species-6239-thumbnail.png",
      7227: "/img/species/thumbnails/species-7227-thumbnail.png",
      7955: "/img/species/thumbnails/species-7955-thumbnail.png",
      9031: "/img/species/thumbnails/species-9031-thumbnail.png",
      9258: "/img/species/thumbnails/species-9258-thumbnail.png",
      9544: "/img/species/thumbnails/species-9544-thumbnail.png",
      9598: "/img/species/thumbnails/species-9598-thumbnail.png",
      9606: "/img/species/thumbnails/species-9606-thumbnail.png",
      9615: "/img/species/thumbnails/species-9615-thumbnail.png",
      96151: "/img/species/thumbnails/species-96151-thumbnail.png",
      9685: "/img/species/thumbnails/species-9685-thumbnail.png",
      9796: "/img/species/thumbnails/species-9796-thumbnail.png",
      9823: "/img/species/thumbnails/species-9823-thumbnail.png",
      9913: "/img/species/thumbnails/species-9913-thumbnail.png",
      10090: "/img/species/thumbnails/species-10090-thumbnail.png",
      10116: "/img/species/thumbnails/species-10116-thumbnail.png",
      13616: "/img/species/thumbnails/species-13616-thumbnail.png",
      28377: "/img/species/thumbnails/species-28377-thumbnail.png",
      8364: "/img/species/thumbnails/species-8364-thumbnail.png",
      284812: "/img/species/thumbnails/species-284812-thumbnail.png"
    };
    
    this.taxIdsToLatinName = {
      4932: "Saccharomyces cerevisiae",
      6239: "Caenorhabditis elegans",
      7227: "Drosophila melanogaster",
      7955: "Danio rerio",
      9031: "Gallus gallus",
      9258: "Ornithorhynchus anatinus",
      9544: "Macaca mulatta",
      9598: "Pan troglodytes",
      9606: "Homo sapiens",
      9615: "Canis lupus familiaris (Dog10K_Boxer_Tasha)",
      96151: "Canis lupus familiaris (ROS_Cfam_1.0)",
      9796: "Equus caballus",
      9823: "Sus scrofa",
      9913: "Bos taurus",
      10090: "Mus musculus",
      10116: "Rattus norvegicus",
      13616: "Monodelphis domestica",
      28377: "Anolis carolinensis",
      8364: "Xenopus tropicalis",
      9685: "Felis catus",
      284812: "Schizosaccharomyces pombe"
    };
  }

  $onInit() {
    this.predictions();
  }

  predictions() {
    const resToKeep = {};
    let i;
    if (this.resources) {
      for (i = 0; i < this.resources.length; i++) {
        if (this.resources[i].filter) {
          resToKeep[this.resources[i].name] = true;
        }
      }
    }

    const predictions = [];
    for (i = 0; i < this.order.length; i++) {
      const species = this.order[i].name;
      if (this.hcop && this.hcop.predictions[species]) {
        if (Object.keys(resToKeep).length) {
          const speciesPredictions = [];
          while (this.hcop.predictions[species].length) {
            const speciesPred = this.hcop.predictions[species].shift();
            const evids = [];
            while (speciesPred.evidence.length) {
              const speciesPredRes = speciesPred.evidence.shift();
              if (resToKeep[speciesPredRes.source]) {
                evids.push(speciesPredRes);
              }
            }
            if (evids.length) {
              speciesPred.evidence = evids;
              speciesPredictions.push(speciesPred);
            }
          }
          if (speciesPredictions.length) {
            this.hcop.predictions[species] = speciesPredictions;
          }
        }
        if (this.hcop.predictions[species].length) {
          predictions.push(this.hcop.predictions[species]);
        }
      }
    }
    if (this.hcop) this.hcop.predictions = predictions;
  }

  togglePanel() {
    this.panelOpen = !this.panelOpen;
  }

  onReciprocalSearch(qtype, query, species) {
    if (this.page === "hcop") {
      this.reciprocalSearch({
        qtype: qtype,
        query: query,
        species: species
      });
      this.predictions();
    } else {
      const ttaxId = species === 0 ? "all" : 9606;
      this._$window.location.href = [
        "/tools/hcop/#!/?q=",
        query,
        "&qtype=",
        qtype,
        "&qtax_id=",
        this.order[species].taxId,
        "&ttax_id=",
        ttaxId,
        "&submit=submit"
      ].join("");
    }
  }
}

const Result = {
  templateUrl: "hcop/result/result.html",
  bindings: {
    hcop: "<",
    resources: "<",
    reciprocalSearch: "&",
    page: "<"
  },
  controller: ResultCtrl,
  controllerAs: "ctrl"
};

export default Result;
