class FooterCtrl {
  constructor() {
    'ngInject';

    this.dataListIsCollapsed = true;
    this.toolsListIsCollapsed = true;
    this.aboutListIsCollapsed = true;
    this.helpListIsCollapsed = true;
    this.downloadsListIsCollapsed = true;
    this.contactListIsCollapsed = true;
    this.newsListIsCollapsed = true;
  }
}

let Footer = {
  controller: FooterCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/footer/footer.html'
};

export default Footer;
