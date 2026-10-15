class PubmedalizerCtrl {
  constructor(EuropePMC){
    'ngInject';

    this._EuropePMC = EuropePMC;
    this.spinnerContainerStyle = {
      position: 'relative',
      margin: 'auto',
      width: '100%',
      height: '150px'
    };
    this.loading = true;

    this.$onChanges = (changesObj) => {
      this.loading = true;
      this.getReferences();
    };
  }

  getReferences(){
    if(this.pubmedIds){
      this._EuropePMC
        .getReference(this.pubmedIds)
        .then((data) => {
          if(data && data.length > 0){
            this.data = data;
            for(let i=0; i<this.data.length; i++){
              this.data[i].showLess = true;
            }
          } else {
            this.showPlainPmids();
          }
          this.loading = false;
        })
        .catch((error) => {
          console.log(error);
          this.showPlainPmids();
          this.loading = false;
        });
    }
  }

  showPlainPmids(){
    this.data = this.pubmedIds.split(/\s*,\s*/)
                             .filter((pmid) => pmid)
                             .map((pmid) => ({
                               pmid: 'PMID: '+pmid,
                               pmidInt: pmid,
                               showLess: true,
                               fallback: true
                             }));
  }

  toggleView(refObj){
    refObj.showLess = ! refObj.showLess;
  }
}

const Pubmedalizer = {
   bindings: {
    pubmedIds: '<',
  },
  templateUrl: 'pubmedalizer/pubmedalizer.html',
  controller: PubmedalizerCtrl
};
export default Pubmedalizer;