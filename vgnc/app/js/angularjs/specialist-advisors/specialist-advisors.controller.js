class SpecialistAdvisorsCtrl {
  constructor(SpecialistAdvisors, NgTableParams, $exceptionHandler){
    'ngInject';
    
    this.error = undefined;
    this.message = undefined;
    this.data = undefined;
    this.spin = true;
    this.service = SpecialistAdvisors;

    this.$onInit = () => {
      this.service.getAllAdvisors()
      .then((response) => {
        this.data = response.data;
        this.spin = false;
        if (! this.data){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            this.message = 'No advisors found';
          }
        } else {
          for (var i = 0; i < this.data.length; i++) {
            var advisorText = '';
            for (var j = 0; j < this.data[i].advisors.length; j++) {
              advisorText += this.data[i].advisors[j].name;
              advisorText += ' ';
              advisorText += this.data[i].advisors[j].address;
              advisorText += ' ';
            }
            this.data[i].advisorText = advisorText;
            
          }
          this.tableParams = new NgTableParams({count: 25}, {dataset: this.data});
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

export default SpecialistAdvisorsCtrl;