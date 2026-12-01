import groupReportTitle, { GENEGROUP_SHELL_TITLE } from '../title.policy';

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
          // F11 Task 5 (spec f11-genegroup-path-urls.md, D6, the P2-A
          // analog — the F6 symbol-report setReport 204-branch precedent,
          // gate round-1 P2-A): an in-app valid→204 transition lands here
          // with the PREVIOUS record's title still standing (this branch
          // previously never touched it — the known-defect class). Reset
          // to the shell's static title, byte-pinned (the served
          // /data/genegroup/ index <title>; exported by the title policy
          // so the byte-form has one source, the D8 named-export shape) —
          // byte-identical to what a fresh 204 deep-link shows, where the
          // shell's own static title never changed under it.
          this._$window.document.title = GENEGROUP_SHELL_TITLE;
          // A nonexistent-int id resolves successfully (CGI 204) but renders
          // a soft-404 inside the `report` state — the transition-time
          // canonical policy will already have self-canonicalized this URL.
          // Canonicalizing a 404 is actively harmful (PRD non-goal), so clear
          // it; the Canonical service stays the sole DOM owner (spec F2 C6).
          this._Canonical.clear();
        }
      } else {
        // F11 Task 5 (spec f11-genegroup-path-urls.md, D6): per-record
        // <title> at this, the site's only per-record title binding (the
        // existing live seam — the shipped name-only literal becomes the
        // pure policy's composition; the F6 symbol-report title.policy
        // precedent, group-route edition). The policy embeds the resolved
        // id parenthetical — the uniqueness guarantee (family_new.id is
        // an int PK; groupName alone is not unique: family_new.name is a
        // non-unique KEY) — and its null-guard family is unreachable
        // here by construction (this branch is the else of
        // !this.group.groupID), so the direct assignment is the whole
        // seam.
        this._$window.document.title = groupReportTitle(this.group);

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
