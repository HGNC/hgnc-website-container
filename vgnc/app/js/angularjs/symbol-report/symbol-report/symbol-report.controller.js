export default class SReportCtrl {

  constructor($window, $exceptionHandler, SymbolReport) {
    "ngInject";

    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._SymbolReport = SymbolReport;
    
    this.headTitle = "Gene symbol report | Vertebrate Gene Nomenclature Committee";
    this.data = undefined;
    this.spin = true;
    this.hcopComplete = false;
    this.hgncID = 0;
    this.errorMessage = undefined;
    this.listOpen = {};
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
      this.headTitle =
        this.data.symbol +
        " gene symbol report | Vertebrate Gene Nomenclature Committee";
      this._$window.document.title = this.headTitle;
      this.metaDescription =
        "Vertebrate Gene Nomenclature Committee (VGNC) approved gene symbol report for " +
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
      this._$window.document.getElementsByTagName('meta').namedItem('description').setAttribute('content', this.metaDescription);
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
}
