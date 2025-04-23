class FooterCtrl {
  constructor(GetHosts) {
    'ngInject';

    this.dataListIsCollapsed = true;
    this.toolsListIsCollapsed = true;
    this.aboutListIsCollapsed = true;
    this.helpListIsCollapsed = true;
    this.downloadsListIsCollapsed = true;
    this.contactListIsCollapsed = true;
    this.twinListIsCollapsed = true;
    this.newsListIsCollapsed = true;
    this.biomartHost = undefined;
    this.vgncHost = undefined;
    this.restHost = undefined;
    this.pgncHost = undefined;
    this._GetHosts = GetHosts;
    this.getHosts();
  }

  getHosts() {
    this._GetHosts
      .getHosts()
      .then(hosts => {
        this.biomartHost = hosts.biomart;
        this.vgncHost = hosts.vgnc;
        this.restHost = hosts.rest;
        this.pgncHost = hosts.pgnc;
      })
      .catch(error => console.log(error));
  }
}

let Footer = {
  controller: FooterCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/footer/footer.html'
};

export default Footer;
