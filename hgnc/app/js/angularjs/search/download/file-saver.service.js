export default class SearchFileSaver {
  constructor(FileSaver, Blob){
    'ngInject';

    this._FileSaver = FileSaver;
    this._Blob = Blob;
  }

  toText(data){
    const time = Date.now();
    const blob = new this._Blob([data], { type: 'text/plain; charset=utf-8' });
    this._FileSaver.saveAs(blob, `hgnc-search-${time}.txt`);
  }

  toJSON(data){
    const time = Date.now();
    const blob = new this._Blob([data], { type: 'application/json; charset=utf-8' });
    this._FileSaver.saveAs(blob, `hgnc-search-${time}.json`);
  }
}