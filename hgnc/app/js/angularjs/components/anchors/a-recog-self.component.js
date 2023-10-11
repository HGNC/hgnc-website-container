class ARecogSelfCtrl {
  constructor($location) {
    'ngInject';

    this._$location = $location;
    this.external = false;
    this.self = false;
    this.fullHref = '';

    this.$onInit = () => this.init();
  }

  init() {
    this.fullHref = this.href;
    this.external = false;
    this.self = false;
    if (this.fullHref && this.fullHref.substr(0, 4) !== 'http') {
      const host = this._$location.host();
      let port = '';
      if (this._$location.port() !== 80) {
        port = ':' + this._$location.port();
      }
      this.fullHref =
        this._$location.protocol() + '://' + host + port + this.href;
    } else {
      this.external = true;
    }

    if (this.fullHref === this._$location.absUrl()) {
      this.self = true;
    }
  }
}

let ARecogSelf = {
  templateUrl: 'components/anchors/a-recog-self.html',
  bindings: {
    href: '<',
    bind: '<'
  },
  controller: ARecogSelfCtrl
};

export default ARecogSelf;
