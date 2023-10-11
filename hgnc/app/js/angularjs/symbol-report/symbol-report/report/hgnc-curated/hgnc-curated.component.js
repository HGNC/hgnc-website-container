class CuratedCtrl {
  constructor() {
    this.$onInit = () => {
      if (this.source === "VGNC") {
        this.tooltipText =
          "Derived homology by the HGNC as part of the Vertebrate Gene Nomenclature Committee (VGNC) project.";
      } else {
        this.tooltipText =
          "Manually curated by a member of the HGNC and not derived from the linked resource.";
      }

      if (this.source) {
        this.show =
          this.source === "HGNC" || this.source === "VGNC" ? true : false;
      } else {
        this.show = true;
      }
    };
    this.tooltipPlacement = "bottom-left";
  }
}

const HGNCCurated = {
  templateUrl: "symbol-report/symbol-report/report/hgnc-curated/hgnc-curated.html",
  bindings: {
    tooltipPlacement: "@",
    tooltipText: "@",
    source: "<",
  },
  controller: CuratedCtrl,
};

export default HGNCCurated;
