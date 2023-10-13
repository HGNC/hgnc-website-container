class HGNCDataPanelCtrl{
  constructor($scope, HelpModal){
    "ngInject";

    this._HelpModal = HelpModal;
    this.data = [];
    this.altSymbolMultiCol = {
      "Previous symbols": false,
      "Alias symbols": false
    };

    this.hgncSections = [
      ["symbol",              "Approved symbol",      "app_sym"],
      ["name",                "Approved name",        "app_name"],
      ["locus_type",          "Locus type",           "locus_type"],
      ["vgnc_id",             "VGNC ID",              "vgnc_id"],
      ["status",              "Symbol status",        "status"],
			["taxon_id",            "Taxonomy ID",          "taxon_id"],
			["display_species",     "Species",              "display_species"],			
      ["prev_symbols",        "Previous symbols",     "prev_syms"],
      ["prev_names",          "Previous names",       "prev_names"],
      ["alias_symbols",       "Alias symbols",        "alias_syms"],
      ["alias_names",         "Alias names",          "alias_names"],
      ["chromosome_location", "Chromosomal location", "chr"],
      ["groups",              "Gene groups",          "gene_group"],
    ];
  }

  $onInit() {

    this.hgncSections.forEach((item, index) => {
      const section = {
        label: item[1],
        helpURL: `/help/symbol-report/index.html#${item[2]}`,
      };
      if(this.hgncData && this.hgncData[item[0]]){ 
        if(item[0] === "prev_symbols"){
          if(this.hgncData[item[0]].length > 4){
            this.altSymbolMultiCol["Previous symbols"] =  true;
          }
        }
        if(item[0] === "alias_symbols"){
          if(this.hgncData[item[0]].length > 4){
            this.altSymbolMultiCol["Alias symbols"] =  true;
          }
        }

        if(this.hgncData[item[0]].constructor === Array){
          section.values = this.hgncData[item[0]];
        } else {
          section.values = [
            this.hgncData[item[0]]
          ];
        }
        this.data.push(section);
      }
    });
  }

  openHelp(config){
    this._HelpModal.open(config);
  }

  arryLen(arry){
    return arry.length;
  }
}

const HGNCDataPanel = {
  templateUrl: 
    "symbol-report/symbol-report/report/data-panel/data-panel.html",
  bindings: {
    hgncData: "<"
  },
  controller: HGNCDataPanelCtrl,
  controllerAs: "ctrl",
};

export default HGNCDataPanel;