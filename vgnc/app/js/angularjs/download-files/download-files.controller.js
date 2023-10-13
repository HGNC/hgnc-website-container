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
    
  _setReferenceStats(species, chr) {
    this._DownloadFiles
      .getReferenceStats(species, chr)
      .then(data => {
        this.referenceStats = data;
        if (chr === 'Unplaced') {
          chr = 'Un';
        } 
        if (chr === 'All') {
          this.allFile = this.speciesUrlName + '_vgnc_gene_set_All';
        } else {
          this.allFile = this.speciesUrlName + '_vgnc_gene_set_chr_' + chr;
        }
                
        if (!this.referenceStats || !this.referenceStats.total) {
          throw new Error('No results found!');
        }

        for (let i = 0; i < this.referenceStats.groups.length; i++) {
          const groupFile = this.referenceStats.groups[i].group.replace(
            / /g,
            '_'
          );
          groupFile = this.speciesUrlName + '_' + groupFile;
          let cdChr = chr === 'mitochondria' ? 'mito' : chr;
          if (chr === 'All') {
            this.referenceStats.groups[i].file = `${groupFile}_${chr}`;
            this.referenceStats.groups[
              i
            ];
          } else {
            this.referenceStats.groups[i].file = `${groupFile}_chr_${chr}`;
            this.referenceStats.groups[
              i
            ];
          }
          for (let j = 0; j < this.referenceStats.groups[i].types.length; j++) {
            const typeFile = this.referenceStats.groups[i].types[
              j
            ].type.replace(/,? /g, '_');
            typeFile = this.speciesUrlName + '_' + typeFile;
            if (chr === 'All') {
              this.referenceStats.groups[i].types[j].file = `${typeFile}_${chr}`;
              this.referenceStats.groups[i].types[
                j
              ];
            } else {
              this.referenceStats.groups[i].types[
                j
              ].file = `${typeFile}_chr_${chr}`;
              this.referenceStats.groups[i].types[
                j
              ];
            }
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
      this._DownloadFiles.getSpeciesChrs(this.species)
      .then((response) => {
        var chrs = response.data
        if (chrs.length) {
          var ordering = {};
          var sortOrder = [ 
            1, '1_random',  '1A', '1a', '1B', '1b',
            2, '2_random', '2A', '2a', '2B', '2b', 
            3, '3_random', '3A', '3a', '3B', '3b',
            4, '4_random', '4A', '4a', '4B', '4b',
            5, '5_random', '5A', '5a', '5B', '5b',
            6, '6_random', '6A', '6a', '6B', '6b',
            7, '7_random', '7A', '7a', '7B', '7b',
            8, '8_random', '8A', '8a', '8B', '8b',
            9, '9_random', '9A', '9a', '9B', '9b',
            10, '10_random', '10A', '10a', '10B', '10b',
            11, '11_random', '11A', '11a', '11B', '11b',
            12, '12_random', '12A', '12a', '12B', '12b',
            13, '13_random', '13A', '13a', '13B', '13b',
            14, '14_random', '14A', '14a', '14B', '14b',
            15, '15_random', '15A', '15a', '15B', '15b',
            16, '16_random', '16A', '16a', '16B', '16b',
            17, '17_random', '17A', '17a', '17B', '17b',
            18, '18_random', '18A', '18a', '18B', '18b',
            19, '19_random', '19A', '19a', '19B', '19b',
            20, '20_random', '20A', '20a', '20B', '20b',
            21, '21_random', '21A', '21a', '21B', '21b',
            22, '22_random', '22A', '22a', '22B', '22b',
            23, '23_random', '23A', '23a', '23B', '23b',
            24, '24_random', '24A', '24a', '24B', '24b',
            25, '25_random', '25A', '25a', '25B', '254b',
            26, '26_random', '26A', '26a', '26B', '26b',
            27, '27_random', '27A', '27a', '27B', '27b',
            28, '28_random', '28A', '28a', '28B', '28b',
            29, '29_random', '29A', '29a', '29B', '29b',
            30, '30_random', '30A', '30a', '30B', '30b',
            31, '31_random', '31A', '31a', '31B', '31b',
            32, '32_random', '32A', '32a', '32B', '32b',
            33, '33_random', '33A', '33a', '33B', '33b',
            34, '34_random', '34A', '34a', '34B', '34b',
            35, '35_random', '35A', '35a', '35B', '35b',
            36, '36_random', '36A', '36a', '36B', '36b',
            37, '37_random', '37A', '37a', '37B', '37b',
            38, '38_random', '38A', '38a', '38B', '38b',
             'A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'D1', 'D2', 'D3', 'D4', 'E1', 'E2', 'E3', 'F1', 'F2',
            'X',
            'Y',
            'MT'
          ];
        
          for (var i=0; i<sortOrder.length; i++)
            ordering[sortOrder[i]] = i;

          var sorted = chrs.sort( function(a, b) {
            return (ordering[a.displayName] - ordering[b.displayName]) || a.displayName.localeCompare(b.displayName);
          });
          this.speciesChrs =  sorted;
        } else {
          this.speciesChrs = response.data;
        }
        
        this.speciesChrs.unshift({ 
          displayName: 'All',
        });
        this.speciesChrs.push({ 
          displayName: 'Unplaced',
        });
        this.chr = this.speciesChrs[0].displayName;
        this.updateStats();
      });
    }
  }

  updateStats() {
    this._untouched = false;
    this._setReferenceStats(this.species, this.chr);
  }
}
