export default class PageFacetsCtrl {
  constructor($window) {
    "ngInject";

    this._$window = $window;
  }

  add(filter) {
    const query = this.query || "";
    let url = `/tools/search/#!/?query=${query}&rows=${this.rows}&start=${this.start}`;
    if (this.filters && this.filters.length) {
      this.filters.forEach(f => {
        const currentFilter = f.split(':');
        if (currentFilter[0] !== filter.key) {
          url += `&filter=${f}`;
        }
      });
    }
    const val = filter.key === 'document_type' ? filter.value.toLowerCase() : filter.value;
    url += `&filter=${filter.key}%3A%22${val}%22`;
    this._$window.location.href = url;
  }
}