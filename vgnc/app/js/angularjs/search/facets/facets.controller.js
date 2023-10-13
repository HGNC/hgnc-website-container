export default class FacetsCtrl {
    constructor($window){
      "ngInject";
      
      this._$window = $window;
    }
  
    add(filter) {
      if (typeof(this.query) == "undefined"){
        this.query = "";
      }
      const query = this.query || "";

      let url = `${this.url}?query=${this.query}&rows=${this.rows}&start=${this.start}`;
      if(this.filters) {
        this.filters.forEach(f => {
          if (f.key !== filter.key) {
            url += `&filter=${f.key}%3A%22${f.value}%22`;
          }
        });
      }
      url += `&filter=${filter.key}%3A%22${filter.value}%22`;
      this._$window.location.href = url;
    }
  }