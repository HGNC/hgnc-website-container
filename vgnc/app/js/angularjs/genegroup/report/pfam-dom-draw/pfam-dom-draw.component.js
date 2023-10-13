import PfamDomDraw from './../../../../hgnc/pfam-dom-draw/pfam-dom-draw';

PfamDomDraw.prototype._draw_protein = function (index, container){
  //settings, container, i, up, gene
  const drawID = `draw${index}`;
  this.settings.spinnerColor = "#41924b";
  jQuery('<div>').attr({id: drawID}).css({overflow: 'auto', 'max-width': '1108px'}).appendTo(jQuery(container));
  jQuery('<div>').attr({id: `spinner${index}`}).css({margin: '0 auto', width: '10%'}).appendTo(jQuery(`#${drawID}`));
  jQuery(`#spinner${index}`).spinner({dashes: 120, innerRadius: 10, outerRadius: 15, color: this.settings.spinnerColor});
  // 'http://pfam.xfam.org/protein/' + this.uniprot + '/graphic'
  const jqxhr = jQuery.getJSON(`/cgi-bin/protein/pfam-domains?up=${this.uniprot}`, (data) => {
    let tot_len;
    jQuery.each(data, (index, prot) => {
      let length = parseInt(prot.length);
      let scale = 1;
      if(length > 896){
        if(length/896 >= 1.5) scale = 2;
      }

      const paper = this._create_paper(drawID, length, scale);
      const regions = prot.regions;
      for (let domI in regions) {
        this._create_dom(paper, regions[domI], `dom${index}-${domI}`, scale);
      }
      length = parseInt(length/scale);
      tot_len = length+20;
      jQuery(`div#${drawID} svg`).attr('width', tot_len);
      jQuery(`div#${drawID} svg`).attr('height', 48);
      const marg = (tot_len /2) * -1;
      jQuery(`div#${drawID} svg`).css({left: '50%', 'margin-left': marg});
      jQuery(`#spinner${index}`).remove();
    });

    jQuery(`#${drawID}`).mCustomScrollbar({
      axis:'x',
      theme:'3d-thick-dark',
      scrollInertia: 0
    });

    jQuery('.mCSB_container').css({width: `${tot_len}px`})

  }).fail(( jqxhr, textStatus, error ) => {
    const err = `${textStatus}, ${error}`;
    console.warn( `Pfam request Failed: ${err}` );
    jQuery(`#spinner${index}`).remove();
    jQuery(`#${drawID}`).append('<p style="text-align:center; color: red; font-family:monospace">Error fetching Pfam data</p>');
  });

  jQuery(`#${drawID}`).css({
    height: '70px'
  });
}

PfamDomDraw.prototype._create_dom = function (paper, region, id, scale){
  const start  = parseInt((parseInt(region.start)/parseInt(scale)) + 9);
  const end    = parseInt((parseInt(region.end)/parseInt(scale)) + 9);
  const length = end - start;
  const dom = paper.rect(
    start,  //start position X
    10.5,    //start position Y constant
    length, //length
    20,     //width constant
    10      //radius of curve constant
  ).attr({
    fill:   `90-#ffffff-${region.colour}:50-#ffffff`,
    stroke: region.colour,//'none',
    cursor: 'pointer'
  });
  const text_len = region.text.length * 9;
  if(length > text_len + 2){
    const textstart = parseInt((length/2) + start);
    const textcol = this._idealTextColor(region.colour);
    const text = paper.text(textstart, 20, region.text).attr({
      'fill': textcol,
      'font-size': 10,
      'cursor': 'pointer'
    });
    text.node.id = `${id}text`;
    jQuery(`#${id}text`).qtip({
      content: `<strong>${region.text}</strong>: ${region.metadata.description} [Pfam:${region.metadata.accession}]`,
      style: {
        width: 200,
        padding: 5,
        background: '#F1F5F8',
        color: '#41924b',
        textAlign: 'center',
        border: {
            width: 1,
            radius: 3,
            color: '#41924b'
        },
        tip: 'bottomMiddle',
      },
      position: {
          target: 'mouse',
            corner: {
              tooltip: 'bottomMiddle'
            }
      }
    });
    jQuery(`#${id}text`).click(() => {
      this._document.location.href=`http://pfam.xfam.org${region.href}`;
    });
  }
  dom.node.setAttribute('id', id);
  jQuery(`#${id}`).qtip({
    content: `<strong>${region.text}</strong>: ${region.metadata.description} [Pfam:${region.metadata.accession}]`,
    style: {
      width: 200,
      padding: 5,
      background: '#F1F5F8',
      color: '#41924b',
      textAlign: 'center',
      border: {
          width: 1,
          radius: 3,
          color: '#41924b'
      },
      tip: 'bottomMiddle',
    },
    position: {
      target: 'mouse',
        corner: {
          tooltip: 'bottomMiddle'
        }
    }
  });
  jQuery(`#${id}`).click(function(){
    this._document.location.href=`http://pfam.xfam.org${region.href}`;
  });
  return dom;
}

class PfamDomDrawCtrl {
  constructor(){
    'ngInject';

    this.panelOpen = true;
    this.pfamDomDraw = undefined;
    this.$onChanges = (changesObj) => {
      this.pfamDomDraw = PfamDomDrawCtrl._pfamDomDrawFactory(
        this.gene,
        this.uniprot,
        {
          spinnerColor: '#003366'
        }
      );
      this.pfamDomDraw.pfam_doms();
    };
  }

  static _pfamDomDrawFactory(gene, uniprot, options){
    return new PfamDomDraw(gene, uniprot, options);
  }

  togglePanel(){
    this.panelOpen = this.panelOpen ? false : true;
  }
}
const DomDraw = {
  templateUrl: 'genegroup/report/pfam-dom-draw/pfam-dom-draw.html',
  bindings: {
    uniprot: '<',
    gene: '<',
    geneId: '<',
    geneSpp: '<'
  },
  controller: PfamDomDrawCtrl,
  controllerAs: 'ctrl'
};

export default DomDraw;