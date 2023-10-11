import ExtResCtrl from "./../external-resources.controller";

const ClinicalPanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/clinical-panel/clinical-panel.html",
  bindings: {
    symbol: "<",
    clinicalData: "<",
    defaultClosed: "@",
    listOpen: "<",
  },
  controller: ExtResCtrl,
};

export default ClinicalPanel;
