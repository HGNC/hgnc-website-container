import jQuery from 'jquery';
import 'jquery.raphael.spinner';
import IHAG from './../iHAG/iHAG';

export default class GGMap {
  constructor(id, settings, groupID){
    this._jQuery = jQuery;
    this.id = id;
    this.allowMove = false;
    this.groupID = groupID ? groupID : this._jQuery(`div#${id}`).attr('data-gg-id');
    this.settings = {
      titleColor             : '#003366',
      titleText              : 'Gene group hierarchy map',
      titleFontSize          : '19.2',
      titleFontFamily        : 'Luxi Sans,Helvetica,Arial,Geneva,sans-serif',
      lineColor              : '#444',
      highlightColor         : '#B40000',
      subjectRectFillColor   : '#EF981B',
      subjectRectStrokeColor : '#EF981B',
      subjectTextColor       : '#444',
      subjectActiveOpacity   : 0.25,
      subjectNormOpacity     : 1,
      defaultRectFillColor   : '#003366',
      defaultRectStrokeColor : '#003366',
      defaultTextColor       : '#FFF',
      defaultActiveOpacity   : 0.25,
      defaultNormOpacity     : 1,
      minPaperX              : 1,
      minPaperY              : 1,
      layout                 : 'centric',
      targetSubjectID        : this.groupID,
      containerID            : this.id,
      spinnerColor           : '#003366',
      fontFamily             : 'Luxi Sans,Helvetica,Arial,Geneva,sans-serif'
    };

    for(let key in settings){
      if (!settings.hasOwnProperty(key)) continue;
      if(this.settings.hasOwnProperty(key)) this.settings[key] = settings[key];
    }
    
    this._jQuery('<div>').attr({id: `${this.id}-setmap-spinner`}).css({margin: '0 auto', width: '10%'}).appendTo(this._jQuery(`div#${this.id}`));
    this._jQuery(`#${this.id}-setmap-spinner`).spinner({dashes: 120, innerRadius: 10, outerRadius: 15, color: this.settings.spinnerColor});
    
    const jqXHR = this._draw();
    jqXHR.done(() => {
      this.linkMode();
      this.modeControl();
      this._jQuery(`div#${this.id}-setmap-spinner`).remove();
    });
  }

  modeControl() {
    const ctrlContainer = this._jQuery('<div></div>')
                              .attr('id', 'mode-control')
                              .css({
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                'background-color': '#fff',
                                padding: '5px',
                                'border': '1px solid',
                                'border-radius': '10px'
                              });
    const modeLabel = this._jQuery('<div></div>').css({float: 'left', 'margin-right': '5px'});
    this._jQuery('<i></i>').attr('aria-hidden', 'true').addClass('fa').addClass('fa-arrows').appendTo(modeLabel);
    this._jQuery('<span></span>').css({'margin-left': '3px'}).text('Rearrange mode').appendTo(modeLabel);
    const modeSwitch = this._jQuery('<div></div>').addClass('onoffswitch').css({float: 'right'});
    const checkbox = this._jQuery('<input></input>')
                         .attr({type: 'checkbox', name: "onoffswitch", id: "myonoffswitch"})
                         .addClass('onoffswitch-checkbox');
    checkbox.appendTo(modeSwitch);   
    this._jQuery('<label></label>').attr('for', 'myonoffswitch').addClass('onoffswitch-label').appendTo(modeSwitch);
    modeLabel.appendTo(ctrlContainer);
    modeSwitch.appendTo(ctrlContainer);
    this._jQuery(`#${this.id}`).css({position: 'relative'});
    ctrlContainer.appendTo(this._jQuery(`#${this.id}`));

    checkbox.change(() => {
      if(checkbox.is(":checked")) {
        this.moveMode();
      } else {
        this.linkMode();
      }
    });
  }

  linkMode(){
    this._jQuery.each(this.iHAG.levels, (levelNum, level) => {
      this._jQuery.each(level, (famNum, fam) => {
        fam.rec.attr({
          "cursor": "pointer"
        }).undrag();
        fam.text.attr({
          "cursor": "pointer"
        }).undrag();

        fam.event = () => {
          window.location.href = `/data/genegroup/#!/group/${fam.id}`;
        };

        fam.rec.click(fam.event);
        fam.text.click(fam.event);

      });
    });
  }

  moveMode(){
    const iHag = this.iHAG;
    const mouseDown = function () {
      // this = element;
      // Original coords for main element
      this.paper.forEach(function(el){
        if(el.type == 'rect'){
          const fillColor = el.id == `rec${iHag.settings.targetSubjectID}` ? iHag.settings.subjectRectStrokeColor : iHag.settings.defaultRectStrokeColor;
          el.attr({"stroke": fillColor});
        }
      });
      let id = this.id;
      id = id.replace(/[a-z]+/i, "rec");
      iHag.settings.selectedID = id;
      this.ox = this.attr("x");
      this.oy = this.attr("y");
      const opacity = id == `rec${iHag.settings.targetSubjectID}` ? iHag.settings.subjectActiveOpacity : iHag.settings.defaultActiveOpacity;
      // Original coords for pair element
      this.pair.ox = this.pair.attr("x");
      this.pair.oy = this.pair.attr("y");
      if (this.type == "text"){
        this.pair.animate({"fill-opacity": opacity}, 500);
        this.pair.animate({"stroke": iHag.settings.highlightColor}, 500);
      }
      else if(this.type == "rect"){
        this.animate({"fill-opacity": opacity}, 500);
        this.animate({"stroke": iHag.settings.highlightColor}, 500);
      }
      this.paper.redrawPath(id, iHag.connections, iHag.settings.highlightColor);
    };

    const mouseDrag = function (dx, dy) {
      let id = this.id;
      id = id.replace(/[a-z]+/i,"rec");
      
      // Move main element
      let att = {x: this.ox + dx, y: this.oy + dy};
      this.attr(att);

      // Move paired element
      att = {x: this.pair.ox + dx, y: this.pair.oy + dy};
      this.pair.attr(att);
      this.paper.redrawPath(id, iHag.connections, iHag.settings.highlightColor);
      this.paper.safari();
    };

    const mouseUp = function () {
      let id = this.id;
      id = id.replace(/[a-z]+/i,"rec");
      const opacity = id == `rec${iHag.settings.targetSubjectID}` ? iHag.settings.subjectNormOpacity : iHag.settings.defaultNormOpacity;
      const stroke  = id == `rec${iHag.settings.targetSubjectID}` ? iHag.settings.subjectRectStrokeColor : iHag.settings.defaultRectStrokeColor;
      if (this.type == "text"){
        this.pair.animate({"fill-opacity": opacity}, 500);
        this.pair.animate({"stroke": stroke}, 500);
      }
      else if(this.type == "rect"){
        this.animate({"fill-opacity": opacity}, 500);
        this.animate({"stroke": stroke}, 500);
      }
      this.paper.redrawPath(id, iHag.connections, iHag.settings.lineColor);
      this.paper.safari();
    };

    this._jQuery.each(this.iHAG.levels, (levelNum, level) => {
      this._jQuery.each(level, (famNum, fam) => {
        fam.rec.unclick(fam.event);
        fam.text.unclick(fam.event);
        fam.rec.attr({
          "cursor": "move"
        }).drag(mouseDrag, mouseDown, mouseUp);
        fam.text.attr({
          "cursor": "move"
        }).drag(mouseDrag, mouseDown, mouseUp);
      });
    });

  }

  _draw(){
    const jqXHR = this._jQuery.getJSON( `/cgi-bin/genegroup/connections?id=${this.groupID}`, (json) => {
      this.iHAG = new IHAG(json, this.settings);
    });
    return jqXHR; 
  }


}