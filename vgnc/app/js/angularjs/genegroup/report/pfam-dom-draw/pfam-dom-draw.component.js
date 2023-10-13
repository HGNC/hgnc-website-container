import PfamDomDraw from './../../../../hgnc/pfam-dom-draw/pfam-dom-draw';

class PfamDomDrawCtrl {
  constructor(){
    'ngInject';

    this.panelOpen = true;
    this.pfamDomDraw = undefined;
    this.$onChanges = (changesObj) => {
      this.pfamDomDraw = PfamDomDrawCtrl._pfamDomDrawFactory(
        this.gene,
        this.uniprot,
        {
          spinnerColor: '#003366'
        }
      );
      this.pfamDomDraw.pfam_doms();
    };
  }

  static _pfamDomDrawFactory(gene, uniprot, options){
    return new PfamDomDraw(gene, uniprot, options);
  }

  togglePanel(){
    this.panelOpen = this.panelOpen ? false : true;
  }
}

const DomDraw = {
  templateUrl: 'genegroup/report/pfam-dom-draw/pfam-dom-draw.html',
  bindings: {
    uniprot: '<',
    gene: '<',
    geneId: '<'
  },
  controller: PfamDomDrawCtrl,
  controllerAs: 'ctrl'
};

export default DomDraw;