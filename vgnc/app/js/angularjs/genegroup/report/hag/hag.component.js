import GGMap from './../../../../vgnc/vgnc-gene-group-mapper/vgnc-gene-group-mapper';

class HAGCtrl {
  constructor(HelpModal){
    'ngInject';
    
    this._HelpModal = HelpModal;
    this.panelOpen = true;
    this.ggMap = undefined;

    this.$onChanges = HAGCtrl._ggMapFactory;

    this.$onChanges = (changesObj) => {
      this.ggMap = HAGCtrl._ggMapFactory(
        'group-hag',
        {
          titleColor: '#F1F4F7',
					defaultRectFillColor   : '#41924b',
					defaultRectStrokeColor : '#41924b',
					spinnerColor           : '#41924b',
          minPaperX: '700'
        },
        this.group
      );
    };
  }

  static _ggMapFactory(tag, options, group){
    return new GGMap(tag, options, group);
  }

  openHelp(config){
    this._HelpModal.open(config);
  }

  togglePanel(){
    this.panelOpen = this.panelOpen ? false : true;
  }

}

const Hag = {
  templateUrl: 'genegroup/report/hag/hag.html',
  bindings: {
    group: '<'
  },
  controller: HAGCtrl,
  controllerAs: 'ctrl'
};

export default Hag;