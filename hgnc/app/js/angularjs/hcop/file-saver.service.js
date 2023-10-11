export default class HCOPFileSaver {
  
  constructor(FileSaver, Blob){
    'ngInject';

    this._FileSaver = FileSaver;
    this._Blob = Blob;
  }

  toText(data){
    const time = Date.now();
    const orderedData = [];

    for (let query in data) {
      if( data.hasOwnProperty(query)) {
        orderedData[data[query].index] = data[query].data;
      }
    }
    const header = [
      'Primary species',
      'Ortholog species',
      'Primary symbol',
      'Ortholog symbol',
      'Primary species DBID',
      'Ortholog species DBID',
      'Primary Ensembl ID',
      'Ortholog Ensembl ID',
      'Primary NCBI gene ID',
      'Ortholog NCBI gene ID',
      'Assertion source(s)'
    ].join("\t");
    const output = [];
    for (let i = 0; i < orderedData.length; i++) {
      //result
      if(! orderedData[i].predictions) continue;
      for (let j = 0; j < orderedData[i].predictions.length; j++){
        //predictions within a species
        for (let k = 0; k < orderedData[i].predictions[j].length; k++) {
          //prediction
          const evidence = [];
          for (let l = 0; l < orderedData[i].predictions[j][k].evidence.length; l++){
            //evidence
            evidence.push(orderedData[i].predictions[j][k].evidence[l].source);
          }
          const line = [];
          line.push(orderedData[i].species_name);
          line.push(orderedData[i].predictions[j][k].species_name);
          
          line.push(orderedData[i].gene_symbol);
          line.push(orderedData[i].predictions[j][k].gene_symbol);

          line.push(orderedData[i].mod_id);
          line.push(orderedData[i].predictions[j][k].mod_id);

          line.push(orderedData[i].ensembl_id);
          line.push(orderedData[i].predictions[j][k].ensembl_id);

          line.push(orderedData[i].ncbi_gene_id);
          line.push(orderedData[i].predictions[j][k].ncbi_gene_id);

          line.push(evidence.join());
          output.push(line.join("\t"));
        }
      } 
    }
    const body = output.join("\n");
    const file = `${header}\n${body}`;
    const blob = new this._Blob([file], { type: 'text/plain; charset=utf-8' });
    this._FileSaver.saveAs(blob, `hcop-${time}.txt`);
  }

  toJSON(data){
    const time = Date.now();
    const blob = new this._Blob([angular.toJson(data)], { type: 'application/json' });
    this._FileSaver.saveAs(blob, `hcop-${time}.json`);
  }
}