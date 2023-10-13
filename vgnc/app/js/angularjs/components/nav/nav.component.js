class NavCtrl {
  constructor(GetHosts) {
    'ngInject';

    this.biomartHost = undefined;
    this.hgncHost = undefined;
    this.restHost = undefined;
    this._GetHosts = GetHosts;
    this.getHosts();
  }

  getHosts() {
    this._GetHosts
      .getHosts()
      .then(hosts => {
        this.biomartHost = hosts.biomart;
        this.hgncHost = hosts.hgnc;
        this.restHost = hosts.rest;
      })
      .catch(error => console.log(error));
  }
}

let Nav = {
  controller: NavCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/nav/nav.html'
};

export default Nav;