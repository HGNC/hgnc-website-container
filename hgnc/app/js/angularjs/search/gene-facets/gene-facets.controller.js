export default class GeneFacetsCtrl {
  constructor($window) {
    "ngInject";

    this._$window = $window;
  }

  add(filter) {
    const query = this.query || "";
    let url = `/tools/search/#!/?query=${query}&rows=${this.rows}&start=${this.start}`;
    if (this.filters && this.filters.length) {
      this.filters.forEach(f => {
        if (f !== `${filter.key}:"${filter.value}"`) {
          url += `&filter=${f}`;
        }
      });
    }
    url += `&filter=${filter.key}%3A%22${filter.value}%22`;
    this._$window.location.href = url;
  }
}
