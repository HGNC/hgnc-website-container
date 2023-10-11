import ExtResCtrl from "./../external-resources.controller";

const NucleotidePanel = {
  templateUrl:
    "symbol-report/symbol-report/report/external-resources/nucleotide-panel/nucleotide-panel.html",
  bindings: {
    symbol: "<",
    nucleotideData: "<",
    defaultClosed: "@",
    listOpen: "<",
  },
  controller: ExtResCtrl,
};

export default NucleotidePanel;
