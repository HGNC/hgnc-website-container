class PrettyJSON {
  constructor(json) {
    this.json = JSON.stringify(json, undefined, 4);
    this.html = this._prettify(this.json);
  }

  _prettify() {
    let thisRawJSON = this.json;
    thisRawJSON = thisRawJSON.replace(/(\r\n|\n|\r)/gm, '<br>');
    thisRawJSON = thisRawJSON.replace(/\s/g, '&nbsp;');
    
    thisRawJSON = thisRawJSON.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
        let cls = 'number';
        if (/^"/.test(match)) {
            if (/:$/.test(match)) {
                cls = 'key';
            } else {
                cls = 'string';
            }
        } else if (/true|false/.test(match)) {
            cls = 'boolean';
        } else if (/null/.test(match)) {
            cls = 'null';
        }
        return '<span class="' + cls + '">' + match + '</span>';
    });
    
    return thisRawJSON;
  }
}

class DisplayJSONCtrl {
  constructor($sce, HTTPMethods) {
    'ngInject';

    this._$sce = $sce;
    this.json = '';
    this.error = false;
    this._HTTPMethods = HTTPMethods;
    this.$onInit = () => this.init();
  }

  init() {
    this._HTTPMethods
      .get(this.jsonSrc)
      .then(d => {
        let prettyJSON = new PrettyJSON(d.data);
        this.json = this._$sce.trustAsHtml(prettyJSON.html);
      })
      .catch(error => {
        console.error(error);
        this.error = true;
      })
  }

}

let DisplayJSON = {
  bindings: {
    jsonSrc: '<'
  },
  templateUrl: 'components/display-json/display-json.html',
  controllerAs: 'vm',
  controller: DisplayJSONCtrl
};

export default DisplayJSON;