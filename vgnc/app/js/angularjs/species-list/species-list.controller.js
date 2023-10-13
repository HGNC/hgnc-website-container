class SpeciesListCtrl {
  constructor(SpeciesList, NgTableParams, $exceptionHandler){
    "ngInject";
    
    this.error = undefined;
    this.message = undefined;
    this.data = undefined;
    this.spin = true;
    this.service = SpeciesList;

    this.$onInit = () => { 
      this.service.setSpecies()
      .then((response) => {
        this.data = response.data; 
        this.spin = false;
        if (! this.data){
          if(response.status !== 204){
            $exceptionHandler("Unknown error. No species returned");
          } else {
            this.message = "No species found";
          }
        } else {
          angular.forEach(this.data, function (data) {
            data.count = parseFloat(data.count);
          });
          this.tableParams = new NgTableParams({count: 25}, {dataset: this.data}, {total: this.data.length});
        }
      })
      .catch((error) => {
        this.spin = false;
        this.error = error.statusText;
        $exceptionHandler(error);
      });
    };
  }
}

export default SpeciesListCtrl;