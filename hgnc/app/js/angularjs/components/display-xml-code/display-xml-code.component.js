class PrettyXML {
  constructor(xml, colorize, indent) {
    this.xml = xml;
    this.colorize = colorize;
    this.indent = indent;
  }

  esc(s) {
    return s.replace(/[-\/&<> ]/g, (c) => { // Escape special chars
      return c == ' ' ? '&nbsp;' : '&#' + c.charCodeAt(0) + ';';
    });
  }

  formatXML() {
    let sm = '<div class="xmt">',
      se = '<div class="xel">',
      sd = '<div class="xdt">',
      sa = '<div class="xat">',
      tb = '<div class="xtb">',
      tc = '<div class="xtc">',
      ind = this.indent || '  ',
      sz = '</div>',
      tz = '</div>',
      re = '',
      is = '',
      ib, ob, at, i;
    if (!this.colorize) {
      sm = se = sd = sa = sz = '';
    }
    this.xml.match(/(?:<)(.*)(?:>)|$/s)[1].split(/>\s*</).forEach((nd) => {
      ob = ('<' + nd + '>').match(/^(<[!?\/]?)(.*?)([?\/]?>)$/s); // Split outer brackets
      ib = ob[2].match(/^(.*?)>(.*)<\/(.*)$/s) || ['', ob[2], '']; // Split inner brackets 
      at = ib[1].match(/^--.*--$|=|('|").*?\1|[^\t\n\f \/>"'=]+/g) || ['']; // Split attributes
      if (ob[1] == '</') is = is.substring(ind.length); // Decrease indent
      re += tb + tc + this.esc(is) + tz + tc + sm + this.esc(ob[1]) + sz + se + this.esc(at[0]) + sz;
      for (i = 1; i < at.length; i++) re += (at[i] == "=" ? sm + "=" + sz + sd + this.esc(at[++i]) : sa + ' ' + at[i]) + sz;
      re += ib[2] ? sm + this.esc('>') + sz + sd + this.esc(ib[2]) + sz + sm + this.esc('</') + sz + se + ib[3] + sz : '';
      re += sm + this.esc(ob[3]) + sz + tz + tz;
      if (ob[1] + ob[3] + ib[2] == '<>') is += ind; // Increase indent
    });
    return re;
  }
}

class DisplayXMLCodeCtrl {
  constructor($sce, HTTPMethods) {
    'ngInject';

    this._$sce = $sce;
    this.xmlText = '';
    this.error = false;
    this._HTTPMethods = HTTPMethods;
    this.$onInit = () => this.init();
  }

  init() {
    let ran = Math.random();
    let src = `${this.xmlSrc}?bitemesafari=${ran}`
    this._HTTPMethods
      .get(src, 'text/xml')
      .then(d => {
        let prettyXML = new PrettyXML(d.data, true);
        this.xmlText = this._$sce.trustAsHtml(prettyXML.formatXML());
      })
      .catch(error => {
        console.error(error);
        this.error = true;
      })
  }

}

let DisplayXMLCode = {
  bindings: {
    xmlSrc: '<'
  },
  templateUrl: 'components/display-xml-code/display-xml-code.html',
  controllerAs: 'vm',
  controller: DisplayXMLCodeCtrl
};

export default DisplayXMLCode;