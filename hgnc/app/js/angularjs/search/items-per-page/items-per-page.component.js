class ItemsPerPageCtrl {
  constructor($location) {
    "ngInject";

    this._$location = $location;
    this.rowOptions = [
      { id: "10", name: "10 items per page" },
      { id: "20", name: "20 items per page" },
      { id: "50", name: "50 items per page" },
      { id: "100", name: "100 items per page" },
      { id: "200", name: "200 items per page" }
    ];

    this.$onChanges = changesObj => {
      if (
        JSON.stringify(changesObj.query.currentValue) ===
        JSON.stringify(changesObj.query.previousValue)
      ) {
        return;
      }
      const rows = this._$location.search().rows;
      if (rows) {
        this.selectedRowOption = {
          id: rows,
          name: `${rows} items per page`
        };
      } else {
        this.selectedRowOption = {
          id: "10",
          name: "10 items per page"
        };
      }
    };
  }

  update(option) {
    this.onUpdate({ option: option });
  }
}

const ItemsPerPage = {
  templateUrl: "search/items-per-page/items-per-page.html",
  bindings: {
    onUpdate: "&",
    query: "<"
  },
  controller: ItemsPerPageCtrl
};

export default ItemsPerPage;
