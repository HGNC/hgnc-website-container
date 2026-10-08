class ReportCtrl {
  constructor($window, $exceptionHandler, HelpModal, Canonical) {
    "ngInject";

    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._HelpModal = HelpModal;
    this._Canonical = Canonical;
    this.notFound = false;
    this.$onInit = () => this.setGroup();
  }

  openHelp(config) {
    this._HelpModal.open(config);
  }

  setGroup() {
    if (this.response) {
      this.group = this.response.data;
      if (this.group.subGroups) {
        this.subHalf = Math.ceil(this.group.subGroups.length / 2);
      }
      if (!this.group.groupID) {
        if (this.response.status !== 204) {
          this._$exceptionHandler(
            `Unknown error. status = ${this.response.status}`
          );
        } else {
          this.notFound = true;
          this.groupMessage = "Group not found";
          // A nonexistent-int id resolves successfully (CGI 204) but renders
          // a soft-404 inside the `report` state — the transition-time
          // canonical policy will already have self-canonicalized this URL.
          // Canonicalizing a 404 is actively harmful (PRD non-goal), so clear
          // it; the Canonical service stays the sole DOM owner (spec F2 C6).
          this._Canonical.clear();
        }
      } else {
        this._$window.document.title =
          this.group.groupName + " | HUGO Gene Nomenclature Committee";

        let genesInFamily = 0;
        if (this.group.genes) {
          genesInFamily = genesInFamily + this.group.genes.length;
        }
        if (this.group.recursiveGeneCount) {
          genesInFamily =
            genesInFamily + parseInt(this.group.recursiveGeneCount, 10);
        }
        this._$window.document
          .querySelector('meta[name="Description"]')
          .setAttribute(
            "content",
            "HUGO Gene Nomenclature Committee (HGNC) gene group report for " +
              this.group.groupName +
              ", containing " +
              genesInFamily +
              " genes within the group."
          );
        this._$window.dataLayer.push(this.group);
        // console.log(this.group);
      }
    } else {
      this._$exceptionHandler("No response provided");
    }
  }
}

let Report = {
  templateUrl: "genegroup/report/report.html",
  controller: ReportCtrl,
  controllerAs: "vm",
  bindings: {
    response: "<",
  },
};

export default Report;
