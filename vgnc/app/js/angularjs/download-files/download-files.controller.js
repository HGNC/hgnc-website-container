export default class DownloadFilesCtrl {
  constructor($scope, $window, DownloadFiles, $exceptionHandler) {
    'ngInject';
    this.spin = true;
    this._DownloadFiles = DownloadFiles;
    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._untouched = true;
    this.chr = 'All';
    this.species = 'All';
    this.speciesUrlName = 'All';
  }

  _setReferenceStats(species) {
    this._DownloadFiles
      .getReferenceStats(species)
      .then(data => {
        this.referenceStats = data;
        this.allFile = this.speciesUrlName + '_vgnc_gene_set_All';


        if (!this.referenceStats || !this.referenceStats.total) {
          throw new Error('No results found!');
        }

        for (let i = 0; i < this.referenceStats.groups.length; i++) {
          const groupFile = (
            this.speciesUrlName + '_' + this.referenceStats.groups[i].group.replace(/ /g, '_')
          ).toLowerCase();
          this.referenceStats.groups[i].file = `${groupFile}_All`;
          this.referenceStats.groups[i];
          for (let j = 0; j < this.referenceStats.groups[i].types.length; j++) {
            const typeFile = (
              this.speciesUrlName + '_' +
              this.referenceStats.groups[i].types[j].type.replace(/,? /g, '_')
            ).toLowerCase();
            this.referenceStats.groups[i].types[j].file = `${typeFile}_All`;
            this.referenceStats.groups[i].types[j];
          }
        }
        this.spin = false;
      })
      .catch(error => {
        throw error;
      });
  }

  $onInit(){
    this._DownloadFiles.getSpeciesList()
    .then((response) => {
      response.data.unshift({
        displayName: 'All',
      });
      this.speciesList = response.data;
      this.setSpeciesChrs();
    })
    .catch((error) => {
      this.spin = false;
      this.error = error.statusText;
      $exceptionHandler(error);
    });
  }

  setSpeciesChrs() {
    this.spin = true;
    console.log('species -- woop', this.species);
    if (this.species == 'All') {
      this.speciesChrs = [{
        displayName: 'All',
      }];
      this.chr = 'All';
      this.speciesUrlName = 'all'
      this.updateStats();
      this.spin = false;
    } else {
      var temp = this.species;
      temp = temp.replace(/ /g, "_");
      this.speciesUrlName = temp.toLowerCase();
      this.speciesChrs.unshift({
        displayName: 'All',
      });
      this.chr = this.speciesChrs[0].displayName;
      this.updateStats();
    }
  }

  updateStats() {
    this._untouched = false;
    this._setReferenceStats(this.species);
  }
}
