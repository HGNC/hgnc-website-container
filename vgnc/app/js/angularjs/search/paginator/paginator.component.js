class PaginatorCtrl {
  constructor ($window, $location){
    'ngInject';

    this._$window = $window;
    this._$location = $location;
  }

  skipToPage(e){
    const code = (e.keyCode ? e.keyCode : e.which);
    if (code === 13) {
      if (this.pageData.page <= 0) {
        this._$window.alert('You must provide a number between 1 and '+this.pageData.total_pages);
        return;
      }
      if (isNaN(this.pageData.page)) {
        this._$window.alert('You must provide a number between 1 and '+this.pageData.total_pages);
        return;
      }

      if (this.pageData.page > this.pageData.total_pages) {
        this._$window.alert('You must provide a number between 1 and '+this.pageData.total_pages);
        return;
      }

      const start = ( this.pageData.page - 1) * this.pageData.rows;
      let url = `${this.pageData.url}?query=${this.pageData.query}&start=${start}&rows=${this.pageData.rows}`;
      
      if(this.pageData.filter){
        url = `${url}${this.pageData.filter}`;
      }
      url = url.substring(16);
      this._$location.url(url);
    }
  }
}

const Paginator = {
  templateUrl: 'search/paginator/paginator.html',
  bindings: {
    pageData: '<'
  },
  controller: PaginatorCtrl
};

export default Paginator;
