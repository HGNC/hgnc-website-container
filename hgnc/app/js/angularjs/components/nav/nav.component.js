class NavCtrl {
  constructor(GetHosts) {
    'ngInject';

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

let Nav = {
  controller: NavCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/nav/nav.html'
};

export default Nav;