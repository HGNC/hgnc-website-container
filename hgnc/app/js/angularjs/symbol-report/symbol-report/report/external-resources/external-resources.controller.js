export default class ExtResCtrl {
  constructor(HelpModal) {
    "ngInject";

    this._HelpModal = HelpModal;
    this.panelOpen = true;
  }

  openHelp(config) {
    this._HelpModal.open(config);
  }

  togglePanel() {
    this.panelOpen = !this.panelOpen;
  }

  toggleList(variable) {
    this.listOpen[variable] = !this.listOpen[variable];
  }

  numKeys(object) {
    return Object.keys(object).length || 0;
  }
}
