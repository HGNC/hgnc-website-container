// Controller for the search results "download" tab: pages through the
// matching result set (queued fetches of 100 rows each) and assembles the
// txt/json export rows handed to SearchFileSaver (_toTxt / _toJSON).
export default class DownloadCtrl {
  constructor(
    $queueFactory,
    SearchFileSaver,
    Search,
    $sce,
    $exceptionHandler,
    Modernizr
  ) {
    "ngInject";
    this._Search = Search;
    this._SearchFileSaver = SearchFileSaver;
    this._$exceptionHandler = $exceptionHandler;
    this._$sce = $sce;
    this.txtQueue = $queueFactory(6, true);
    this.data = {};
    this.active = false;
    this.complete = { isComplete: false };
    this.browser = {
      supportsProgress: Modernizr.progressbar,
    };
  }

  _toTxt(thisDataSet) {
    const ctrl = this;
    let txt = "Type\tSymbol\tName\tID\tURL\tLocus type\tstatus\n";
    for (const key in thisDataSet) {
      if (thisDataSet.hasOwnProperty(key)) {
        const data = thisDataSet[key].data;
        data.forEach((element) => {
          if (element.type === 'gene') {
            // Production origin hard-coded from the dev host — at all five
            // export sites (the three txt rows in _toTxt, the two json
            // URLs in _toJSON): deliberate hardcode of record; no config
            // knob exists, and changing it is out of scope.
            txt += `${element.type}\t${element.gene_symbol}\t${element.gene_name}\t${element.display[1].value}\thttps://www.genenames.org${element.url}\t${element.display[2].value}\t${element.display[3].value}\n`;
          } else if (element.type === 'group') {
            txt += `${element.type}\t\t${element.title}\t${element.display[1].value}\thttps://www.genenames.org${element.url}\t\t\n`;
          } else {
            txt += `${element.type}\t\t${element.title}\t\thttps://www.genenames.org${element.url}${element.url}\t\t\n`;
          }
        });
      }
    }
    ctrl._SearchFileSaver.toText(txt);
  }
  
  _toJSON(thisDataSet) {
    const ctrl = this;
    const ary = [];
    for (const key in thisDataSet) {
      if (thisDataSet.hasOwnProperty(key)) {
        const data = thisDataSet[key].data;
        data.forEach((element) => {
          if (element.type === 'gene') {
            const obj = {
              type: element.type,
              symbol: element.gene_symbol,
              name: element.gene_name,
              hgncID: element.display[1].value,
              locusType: element.display[2].value,
              status: element.display[3].value,
              url: `https://www.genenames.org${element.url}`
            };
            ary.push(obj);
          } else if(element.type === 'group'){
            const obj = {
              type: element.type,
              name: element.title,
              hgncGroupID: element.display[1].value,
              url: `https://www.genenames.org${element.url}`
            };
            ary.push(obj);
          } else {
            const obj = {
              type: element.type,
              name: element.title,
              url: element.url
            };
            ary.push(obj);
          }
        });
      }
    }
    ctrl._SearchFileSaver.toJSON(JSON.stringify(ary));
  }

  download(format) {
    const ctrl = this;
    ctrl.active = true;
    let params = {
      query: ctrl.query,
      filters: ctrl.filters,
    };

    let pages = parseInt(ctrl.numResults, 10) / 100;
    if (parseInt(ctrl.numResults, 10) % 100 === 0) {
      pages = pages - 1;
    }
    ctrl.data = {};
    for (let index = 0; index <= Math.floor(pages) * 100; index += 100) {
      ctrl.data[index] = { data: undefined };
    }

    for (let index = 0; index <= Math.floor(pages) * 100; index += 100) {
      this.complete.isComplete = false;
      ctrl.txtQueue.enqueue(
        function (params) {
          let thisDataSet = this.data;
          let thisComplete = this.complete;
          let url = `/cgi-bin/search/search?query=${params.query}&rows=100&start=${index}`;
          params.filters.forEach((element) => {
            url = `${url}&filter=${element}`;
          });

          return ctrl._Search
            .getResults(url)
            .then((response) => {
              thisDataSet[index] = { data: response.documents };
              const isItSafe = Object.values(thisDataSet).every((value) => {
                thisComplete.isComplete =
                  typeof value.data !== "undefined" ? true : false;
                return thisComplete.isComplete;
              });

              if (isItSafe) {
                ctrl.active = false;
                if (format === 'txt'){
                  ctrl._toTxt(thisDataSet);
                } else if(format === 'json') {
                  ctrl._toJSON(thisDataSet);
                }
              }
            })
            .catch((error) => {
              const err = ctrl._$sce.trustAsHtml(error.data);
              thisDataSet[index].data = {
                error: error,
                url: url,
                index: index,
              };
            });
        },
        {
          data: ctrl.data,
          complete: ctrl.complete,
        },
        [params]
      );
    }
  }
    
}
