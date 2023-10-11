class DBLastUpdatedCtrl {
  constructor(GetDBLastUpdated) {
    'ngInject';

    this.date = undefined;
    this._GetDBLastUpdated = GetDBLastUpdated;
    this.getDate();
  }

  getDate() {
    this._GetDBLastUpdated
      .getDate()
      .then(d => {
        let month = '' + (d.getMonth() + 1);
        let day = '' + d.getDate();
        const year = d.getFullYear();
        if (month.length < 2) month = '0' + month;
        if (day.length < 2) day = '0' + day;
        this.date = [year, month, day].join('-');
      })
      .catch(error => console.log(error));
  }
}

let DBLastUpdated = {
  templateUrl: 'components/db-last-updated/db-last-updated.html',
  controllerAs: 'vm',
  controller: DBLastUpdatedCtrl
};

export default DBLastUpdated;
