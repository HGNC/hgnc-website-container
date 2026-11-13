import symbolReportTitle from './../title.policy';

export default class SReportCtrl {

  constructor($window, $exceptionHandler, SymbolReport) {
    "ngInject";

    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._SymbolReport = SymbolReport;
    
    this.headTitle = "Gene symbol report | HUGO Gene Nomenclature Committee";
    this.data = undefined;
    this.spin = true;
    this.hcopComplete = false;
    this.hgncID = 0;
    this.errorMessage = undefined;
    this.listOpen = {
      "MANE Select": 1,
      "CCDS": 1,
    };
    this.notFound = false;
    this.$onInit = () => this.setReport();

    (function ($) {
      "use strict";

      $(document).on(
        "show.bs.tab",
        '.nav-tabs-responsive [data-toggle="tab"]',
        function (e) {
          var $target = $(e.target);
          var $tabs = $target.closest(".nav-tabs-responsive");
          var $current = $target.closest("li");
          var $parent = $current.closest("li.dropdown");
          $current = $parent.length > 0 ? $parent : $current;
          var $next = $current.next();
          var $prev = $current.prev();
          var updateDropdownMenu = function ($el, position) {
            $el
              .find(".dropdown-menu")
              .removeClass("pull-xs-left pull-xs-center pull-xs-right")
              .addClass("pull-xs-" + position);
          };

          $tabs.find(">li").removeClass("next prev");
          $prev.addClass("prev");
          $next.addClass("next");

          updateDropdownMenu($prev, "left");
          updateDropdownMenu($current, "center");
          updateDropdownMenu($next, "right");
        }
      );
    })(jQuery);
  }

  setReport(){
    if (this.response) {
      this.spin = false;
      this.data = this.response.data;
      
      if (this.response.status === 204) {
        this.notFound = true;
        return;
      }
      // if (!this.data) {
      //   throw "No results found!";
      // }
      // F6 D6 (Task 4): per-record <title>. The dead headTitle seam of
      // record (never bound — prior project) is revived as the binding
      // seam: the pure policy composes the pinned byte-form and this is
      // where it binds to document.title. Null (no id — the null-guard
      // family) leaves the shell's static title untouched. Error/
      // notFound/root keep their static titles by construction (D6 pin):
      // the 204 path early-returns above, never reaching this seam.
      this.headTitle = symbolReportTitle(this.data);
      if (this.headTitle) {
        this._$window.document.title = this.headTitle;
      }
      this.metaDescription =
        "HUGO Gene Nomenclature Committee (HGNC) approved gene symbol report for " +
        this.data.symbol +
        " (" +
        this.data.name +
        ")";
      this._$window.dataLayer.push(this.data);
      if (this.data.alias_symbols) {
        const aliasSymbols = [
          this.data.alias_symbols.slice(0, -1).join(", "),
          this.data.alias_symbols.slice(-1)[0],
        ].join(this.data.alias_symbols.length < 2 ? "" : " and ");
        this.metaDescription =
          this.metaDescription + " also known as " + aliasSymbols;
      }
      if (this.data.external_resources.references) {
        var pubmedIDs = [];
        for (var i = 0; i < this.data.external_resources.references.length; i++) {
          pubmedIDs.push(this.data.external_resources.references[i].id);
        }
        this.data.external_resources.references = {
          pubmed_ids: pubmedIDs.join()
        };
      }
    } else {
      this._$exceptionHandler("No response provided");
    }
  }

  getHCOP(hgncID) {
    if (this.hgncID !== hgncID) {
      this.hcopComplete = false;
      this.spin = true;
      this.hcopData = undefined;
      this._SymbolReport
        .getHCOP(hgncID)
        .then((data) => {
          this.hgncID = hgncID;
          this.spin = false;
          this.hcopData = data;
          this.hcopComplete = true;
          if (!this.hcopData) {
            throw "No HCOP results were found.";
          }
        })
        .catch((error) => {
          this.spin = false;
          this.errorMessage = error;
          //this._$window.alert('Failed: ' + error);
        });
    }
  }
}
