import ExtResCtrl from "./../external-resources.controller";

const ReferencePanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/reference-panel/reference-panel.html",
  bindings: {
    symbol: "<",
    referenceData: "<",
    defaultClosed: "@",
  },
  controller: ExtResCtrl,
};

export default ReferencePanel;
