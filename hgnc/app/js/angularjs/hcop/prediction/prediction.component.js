class PredictionCtrl {
  constructor($sce) {
    "ngInject";

    this._$sce = $sce;

    this.trusted = {};

    this.evidenceSourceToLogo = {
      EggNOG: "/img/external-resource/logo/eggnog_logo.png",
      Ensembl: "/img/external-resource/logo/ensembl_logo.png",
      HGNC: "/img/hgnc/logo/hgnc_logo.png",
      HomoloGene: "/img/external-resource/logo/homologene_logo.png",
      Inparanoid: "/img/external-resource/logo/inparanoid_logo.png",
      NCBI: "/img/external-resource/logo/ncbi_logo.png",
      OMA: "/img/external-resource/logo/oma_logo.png",
      OrthoDB: "/img/external-resource/logo/orthodb_logo.png",
      OrthoMCL: "/img/external-resource/logo/orthomcl_logo.png",
      Panther: "/img/external-resource/logo/panther_logo.png",
      PhylomeDB: "/img/external-resource/logo/phylomedb_logo.png",
      PomBase: "/img/external-resource/logo/pombase_logo.png",
      Treefam: "/img/external-resource/logo/treefam_logo.png",
      ZFIN: "/img/external-resource/logo/zfin_logo.png"
    };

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
      9796: "/img/species/thumbnails/species-9796-thumbnail.png",
      9823: "/img/species/thumbnails/species-9823-thumbnail.png",
      9913: "/img/species/thumbnails/species-9913-thumbnail.png",
      10090: "/img/species/thumbnails/species-10090-thumbnail.png",
      10116: "/img/species/thumbnails/species-10116-thumbnail.png",
      13616: "/img/species/thumbnails/species-13616-thumbnail.png",
      28377: "/img/species/thumbnails/species-28377-thumbnail.png",
      8364: "/img/species/thumbnails/species-8364-thumbnail.png",
      9685: "/img/species/thumbnails/species-9685-thumbnail.png",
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
    
    this.evidenceSourceToFavicon = {
      EggNOG: "/img/external-resource/favicon/eggnog_favicon.png",
      Ensembl: "/img/external-resource/favicon/ensembl_favicon.png",
      HGNC: "/img/hgnc/favicon/hgnc_favicon.png",
      HomoloGene: "/img/external-resource/favicon/homologene_favicon.png",
      Inparanoid: "/img/external-resource/favicon/inparanoid_favicon.png",
      NCBI: "/img/external-resource/favicon/ncbi_favicon.png",
      OMA: "/img/external-resource/favicon/oma_favicon.png",
      OrthoDB: "/img/external-resource/favicon/orthodb_favicon.png",
      OrthoMCL: "/img/external-resource/favicon/orthomcl_favicon.png",
      Panther: "/img/external-resource/favicon/panther_favicon.png",
      PhylomeDB: "/img/external-resource/favicon/phylomedb_favicon.png",
      PomBase: "/img/external-resource/favicon/pombase_favicon.png",
      Treefam: "/img/external-resource/favicon/treefam_favicon.png",
      ZFIN: "/img/external-resource/favicon/zfin_favicon.png"
    };

    this.speciesOrder = {
      9606: 0,
      9598: 1,
      9544: 2,
      10090: 3,
      10116: 4,
      9615: 5,
      9685: 6,
      9796: 7,
      9913: 8,
      9823: 9,
      13616: 10,
      9258: 11,
      9031: 12,
      28377: 13,
      8364: 14,
      7955: 15,
      6239: 16,
      7227: 17,
      4932: 18,
      284812: 19
    };
  }

  evidencePopover(orthResource) {
    const url = this.evidenceSourceToLogo[orthResource];
    return (
      this.trusted[orthResource] ||
      (this.trusted[orthResource] = this._$sce.trustAsHtml(
        `<img src="${url}" alt="${orthResource}" height="60" width="145">`
      ))
    );
  }

  reciprocolPopover() {
    return (
      this.trusted["ReciprocolHelp"] ||
      (this.trusted["ReciprocolHelp"] = this._$sce.trustAsHtml(
        [
          "The <strong>Reciprocal Search</strong> option displayed in the results for each orthology",
          "prediction search enables users to run the reverse species-to-species search. The search",
          "uses either the Ensembl ID or the NCBI Entrez Gene ID for the returned ortholog, i.e. a",
          "human to mouse search with ABCA1 hits mouse Ensembl ID ENSMUSG00000015243, so the",
          "reciprocal search would be for mouse to human with Ensembl ID ENSMUSG00000015243. Sometimes",
          "a one-to-one relation between human and mouse is a one-to-many relation from mouse to human."
        ].join("")
      ))
    );
  }

  doReciprocalSearch() {
    var species;
    if (this.prediction.tax_id == 96151){
      species = this.speciesOrder[9615];
    } else {
      species = this.speciesOrder[this.prediction.tax_id];
    }
    if (this.prediction.ensembl_id) {
      this.reciprocalSearch({
        qtype: "ensembl",
        query: this.prediction.ensembl_id,
        species: species
      });
    } else if (this.prediction.ncbi_gene_id) {
      this.reciprocalSearch({
        qtype: "egene",
        query: this.prediction.ncbi_gene_id,
        species: species
      });
    }
  }
}

const Prediction = {
  templateUrl: "hcop/prediction/prediction.html",
  bindings: {
    prediction: "<",
    reciprocalSearch: "&"
  },
  controllerAs: "ctrl",
  controller: PredictionCtrl
};

export default Prediction;
