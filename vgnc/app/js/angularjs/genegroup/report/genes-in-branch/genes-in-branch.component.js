class GenesInBranchCtrl {
  constructor(NgTableParams, $exceptionHandler, Genegroup, Modal){
    'ngInject';

    this._Modal = Modal;
    this.showTable = false;
    this._Genegroup = Genegroup;
    

    this.$onChanges = (changesObj) => {
      if(changesObj.group.currentValue){
        this._Genegroup.getGenesRecursively(changesObj.group.currentValue)
          .then((response) => {
            this.genesR = response.data;
            if (! this.genesR){
              if(response.status !== 204){
                $exceptionHandler('Unknown error. No status returned');
              } else {
                this.genesRMessage = 'Group recursive genes not found';
              }
            } else {
              this.tableParams = new NgTableParams({count: this.genesR.length}, {dataset: this.genesR, counts:[]});
            }
          })
          .catch((error) => {
            this.genesRError = error.statusText;
            $exceptionHandler(error);
          });

        this._Genegroup.getRecursiveLocusTypeStats(changesObj.group.currentValue)
          .then((response) => {
            this.stats = response.data;
            if (! this.stats){
              if(response.status !== 204){
                $exceptionHandler('Unknown error. No status returned');
              } else {
                this.message = 'Group stats not found';
              }
            }
          })
          .catch((error) => {
            this.error = error.statusText;
            $exceptionHandler(error);
          });
      }
    };

  }

  toggleTable(){
    this.showTable = this.showTable ? false : true;
  }

  showStats(){
    this._Modal.open({
      title: 'Locus types within the subgroups',
      templUrl: 'components/modal/locus-type-stats-modal.html',
      stats: this.stats
    });
  }
}

const GenesInBranch = {
  templateUrl: 'genegroup/report/genes-in-branch/genes-in-branch.html',
  bindings: {
    group: '<',
    count: '<'
  },
  controller: GenesInBranchCtrl,
  controllerAs: 'ctrl'
}

export default GenesInBranch;