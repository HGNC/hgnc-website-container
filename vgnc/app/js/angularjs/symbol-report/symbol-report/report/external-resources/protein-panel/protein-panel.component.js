import ExtResCtrl from "./../external-resources.controller";

const ProteinPanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/protein-panel/protein-panel.html",
  bindings: {
    symbol: "<",
    proteinData: "<",
    defaultClosed: "@",
    listOpen: "<",
  },
  controller: ExtResCtrl,
};

export default ProteinPanel;
