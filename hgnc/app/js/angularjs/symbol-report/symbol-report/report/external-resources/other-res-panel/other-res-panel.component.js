import ExtResCtrl from "./../external-resources.controller";

const OtherResPanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/other-res-panel/other-res-panel.html",
  bindings: {
    symbol: "<",
    otherResData: "<",
    defaultClosed: "@",
  },
  controller: ExtResCtrl,
};

export default OtherResPanel;
