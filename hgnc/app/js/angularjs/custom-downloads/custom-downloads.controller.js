import jQuery from "jquery";

class CustomDownloadsCtrl {
  constructor(
    $location,
    $window,
    $timeout,
    formFields,
    NgTableParams,
    Modal,
    HelpModal
  ) {
    "ngInject";

    this._$location = $location;
    this._$window = $window;
    this.$timeout = $timeout;
    this._formFields = formFields;
    this._Modal = Modal;
    this._HelpModal = HelpModal;

    this.chromosomes = formFields.CHROMOSOMES.HUMAN;
    this.statuses = formFields.STATUSES;
    this.order_by = formFields.ORDER_BY;
    this.hgncAttributes = formFields.ATTRIBUTES.HGNC;
    this.externalAttributes = formFields.ATTRIBUTES.EXTERNAL;
    this.attrLookUp = {};
    this.attrTable = [];
    for (let i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
      this.attrLookUp[formFields.ATTRIBUTES.HGNC[i].value] = true;
      this.attrTable.push(formFields.ATTRIBUTES.HGNC[i]);
    }
    for (let i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
      this.attrLookUp[formFields.ATTRIBUTES.EXTERNAL[i].value] = true;
      this.attrTable.push({
        name: formFields.ATTRIBUTES.EXTERNAL[i].name,
        value: formFields.ATTRIBUTES.EXTERNAL[i].value
      });
    }
    this.output = formFields.OUTPUT;

    this.tableParams = new NgTableParams(
      { count: 10 },
      { dataset: this.attrTable, counts: [5, 10, 20, 40] }
    );
    this.hgncAttrsToggleText = "Select all";
    this.extAttrsToggleText = "Select all";
    this.reset();

    // checks the autofill fix code
    // console.log(this.query);
    // this.$timeout(() => {
    //   console.log(this.query);
    // }, 1000);
  }

  $onInit() {
    this.reset();
  }

  openHelp(config) {
    this._HelpModal.open(config);
  }

  submit() {
    if (jQuery.isEmptyObject(this.query.attrs)) {
      this._Modal.open({
        content: "Cannot submit without any column data attributes.",
        title: "Error"
      });
    } else {
      const patt = /^Make URL/;
      if (patt.test(this.query.output)) {
        const qurl = this._createURI(this.query);
        this._Modal.open({
          title: "URL for your query",
          templUrl: "components/modal/query-url.html",
          qurl: qurl
        });
      } else {
        this._$window.location.href = this._createURI(this.query);
      }
    }
  }

  reset() {
    const uriParams = this._$location.search();
    const defaultParams = {
      order_by: this.order_by[1],
      output: this.output[0],
      attrs: {
        gd_hgnc_id: "1",
        gd_app_sym: "1",
        gd_app_name: "1",
        gd_status: "1",
        gd_prev_sym: "1",
        gd_aliases: "1",
        gd_pub_chrom_map: "1",
        gd_pub_acc_ids: "1",
        gd_pub_refseq_ids: "1"
      },
      prefix: "1",
      status: {
        Approved: "1",
        "Entry Withdrawn": "1"
      }
    };
    this.query = this._parseURI(uriParams, defaultParams);
    if (this.query.submit === "1") {
      this.submit();
    }
  }

  toggleHGNCAttrs() {
    let i;
    if (this.hgncAttrsToggleText !== "Select all") {
      for (i = 0; i < this._formFields.ATTRIBUTES.HGNC.length; i++) {
        if (this.query.attrs[this._formFields.ATTRIBUTES.HGNC[i].value]) {
          delete this.query.attrs[this._formFields.ATTRIBUTES.HGNC[i].value];
        }
      }
      this.hgncAttrsToggleText = "Select all";
    } else {
      for (i = 0; i < this._formFields.ATTRIBUTES.HGNC.length; i++) {
        this.query.attrs[this._formFields.ATTRIBUTES.HGNC[i].value] = "1";
      }
      this.hgncAttrsToggleText = "Deselect all";
    }
  }

  toggleExtAttrs() {
    let i;
    if (this.extAttrsToggleText !== "Select all") {
      for (i = 0; i < this._formFields.ATTRIBUTES.EXTERNAL.length; i++) {
        if (this.query.attrs[this._formFields.ATTRIBUTES.EXTERNAL[i].value]) {
          delete this.query.attrs[
            this._formFields.ATTRIBUTES.EXTERNAL[i].value
          ];
        }
      }
      this.extAttrsToggleText = "Select all";
    } else {
      for (i = 0; i < this._formFields.ATTRIBUTES.EXTERNAL.length; i++) {
        this.query.attrs[this._formFields.ATTRIBUTES.EXTERNAL[i].value] = "1";
      }
      this.extAttrsToggleText = "Deselect all";
    }
  }

  _createURI() {
    let rootPath = "/cgi-bin/download/custom?";
    let key;
    const cols = [];
    for (key in this.query.attrs) {
      if (
        this.query.attrs.hasOwnProperty(key) &&
        parseInt(this.query.attrs[key]) === 1
      ) {
        cols.push("col=" + key);
      }
    }
    rootPath = rootPath.concat(cols.join("&"));

    const statuses = [];
    for (key in this.query.status) {
      if (
        this.query.status.hasOwnProperty(key) &&
        parseInt(this.query.status[key]) === 1
      ) {
        statuses.push("status=" + encodeURI(key));
      }
    }
    if (statuses.length) {
      rootPath = rootPath.concat("&", statuses.join("&"));
    }

    const chrs = [];
    for (key in this.query.chrs) {
      if (
        this.query.chrs.hasOwnProperty(key) &&
        parseInt(this.query.chrs[key]) === 1
      ) {
        chrs.push("chr=" + key);
      }
    }
    if (chrs.length) {
      rootPath = rootPath.concat("&", chrs.join("&"));
    }

    if (this.query.prefix) {
      rootPath = rootPath.concat("&hgnc_dbtag=on");
    }

    if (this.query.limit) {
      rootPath = rootPath.concat("&limit=", this.query.limit);
    }

    if (this.query.order_by) {
      rootPath = rootPath.concat("&order_by=", this.query.order_by.value);
    }

    if (this.query.output) {
      const patt = /JSON$/;
      if (patt.test(this.query.output)) {
        rootPath = rootPath.concat("&format=json");
      } else {
        rootPath = rootPath.concat("&format=text");
      }
    }

    if (this.query.where) {
      rootPath = rootPath.concat("&where=", encodeURI(this.query.where));
    }

    rootPath = rootPath.concat("&submit=submit");

    return rootPath;
  }

  _parseURI(params, query) {
    if (!jQuery.isEmptyObject(params)) {
      let i;
      //attributes
      if (typeof params.col !== "undefined") {
        if (typeof params.col === "string") {
          params.col = [params.col];
        }
        for (i = 0; i < params.col.length; i++) {
          if (i === 0) {
            query.attrs = {};
          }
          if (this.attrLookUp[params.col[i]]) {
            query.attrs[params.col[i]] = "1";
          }
        }
      }

      //status
      if (typeof params.status !== "undefined") {
        if (typeof params.status === "string") {
          params.status = [params.status];
        }
        for (i = 0; i < params.status.length; i++) {
          params.status[i] = params.status[i].replace("%20", " ");
          if (i === 0) {
            query.status = {};
          }
          if (
            params.status[i] === "Approved" ||
            params.status[i] === "Entry Withdrawn"
          ) {
            query.status[params.status[i]] = "1";
          }
        }
      }

      //chromosomes
      if (typeof params.chr !== "undefined") {
        if (typeof params.chr === "string") {
          params.chr = [params.chr];
        }
        for (i = 0; i < params.chr.length; i++) {
          const patt = /^(\d+|X|Y|mito|reserved|XandY)$/;
          if (i === 0) {
            query.chrs = {};
          }
          if (patt.test(params.chr[i])) {
            query.chrs[params.chr[i]] = "1";
          }
        }
      }

      //where
      if (typeof params.where === "string") {
        query.where = params.where;
      }

      //orderBy
      if (typeof params.order_by === "string") {
        for (i = 0; i < this.order_by.length; i++) {
          if (this.order_by[i].value === params.order_by) {
            query.order_by = this.order_by[i];
            break;
          }
        }
      }

      //output
      if (typeof params.format === "string") {
        for (i = 0; i < this.output.length; i++) {
          if (this.output[i].value === params.format) {
            query.output = this.output[i];
            break;
          }
        }
      }

      //limit
      if (typeof params.limit === "string") {
        query.limit = parseInt(params.limit);
      }

      //prefix
      if (typeof params.hgnc_dbtag === "string" && params.hgnc_dbtag === "on") {
        query.prefix = "1";
      }

      //submit
      if (typeof params.submit === "string") {
        query.submit = "1";
      }
    }
    return query;
  }
}

export default CustomDownloadsCtrl;
