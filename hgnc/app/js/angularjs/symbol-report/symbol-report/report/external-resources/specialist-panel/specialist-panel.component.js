import ExtResCtrl from "./../external-resources.controller";

const SpecialistPanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/specialist-panel/specialist-panel.html",
  bindings: {
    symbol: "<",
    specialistData: "<",
    defaultClosed: "@",
  },
  controller: ExtResCtrl,
};

export default SpecialistPanel;
