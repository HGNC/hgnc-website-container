import ExtResCtrl from "./../external-resources.controller";

const GenePanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/gene-panel/gene-panel.html",
  bindings: {
    symbol: "<",
    geneData: "<",
    defaultClosed: "@",
  },
  controller: ExtResCtrl,
};

export default GenePanel;
