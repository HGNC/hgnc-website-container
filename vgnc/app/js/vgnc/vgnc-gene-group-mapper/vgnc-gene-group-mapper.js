import jQuery from 'jquery';
import 'jquery.raphael.spinner';
import IHAG from './../../hgnc/iHAG/iHAG';
import GGMap from './../../hgnc/hgnc-gene-group-mapper/hgnc-gene-group-mapper';


GGMap.prototype._draw = function(){
  const jqXHR = this._jQuery.getJSON( `/cgi-bin/genegroup/connections?id=${this.groupID}`, (json) => {
    this.iHAG = new IHAG(json, this.settings);
  });
  return jqXHR; 
}

export default GGMap;