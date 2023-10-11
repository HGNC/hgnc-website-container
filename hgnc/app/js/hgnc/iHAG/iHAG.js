import $ from 'jquery';
import Raphael from 'raphael-browserify';

export default class IHAG {
  constructor(data, settings){
    this.data = data;
    this.settings = {
      titleColor             : "#444",
      titleText              : "Horizontal acyclic graph",
      titleFontFamily        : "Tahoma,Verdana,Arial,Helvetica,sans-serif",
      titleFontSize          : "20",
      titlePosX              : "10",
      titlePosY              : "12",

      lineColor              : "#444",
      highlightColor         : "#B40000",
      subjectRectFillColor   : "#444",
      subjectRectStrokeColor : "#444",
      subjectTextColor       : "#000",
      subjectActiveOpacity   : 1,
      subjectNormOpacity     : .25,

      defaultRectFillColor   : "#444",
      defaultRectStrokeColor : "#444",
      defaultTextColor       : "#FFF",
      defaultActiveOpacity   : .25,
      defaultNormOpacity     : 1,

      minPaperX              : 924,
      minPaperY              : 1,
      layout                 : 'centric',//'topOrientated';
      targetSubjectID        : 0,
      containerID            : 'hag',
      paperColor             : '#F1F4F7'
    };

    for(let key in settings){
      if (!settings.hasOwnProperty(key)) continue;
      if(this.settings.hasOwnProperty(key)) this.settings[key] = settings[key];
    }

    function tco(f) {// Flattens out recursion methods to save stack memory
      return function accumulator() {
        const accumulated = [];
        accumulated.push(arguments);
        let value;
        let active = false;
        if (!active) {
          active = true;
          while (accumulated.length) {
            value = f.apply(this, accumulated.shift());
          }
          active = false;
          return value;
        }
      };
    }

    Raphael.fn.createPath = function (obj1, obj2) {
      const bb1 = obj1.getBBox(),
            bb2 = obj2.getBBox(),
            p = [{x: bb1.x + bb1.width / 2, y: bb1.y - 1},
            {x: bb1.x + bb1.width / 2, y: bb1.y + bb1.height + 1},
            {x: bb1.x - 1, y: bb1.y + bb1.height / 2},
            {x: bb1.x + bb1.width + 1, y: bb1.y + bb1.height / 2},
            {x: bb2.x + bb2.width / 2, y: bb2.y - 1},
            {x: bb2.x + bb2.width / 2, y: bb2.y + bb2.height + 1},
            {x: bb2.x - 1, y: bb2.y + bb2.height / 2},
            {x: bb2.x + bb2.width + 1, y: bb2.y + bb2.height / 2}],
            d = {}, dis = [];
      for (let i = 0; i < 4; i++) {
        for (let j = 4; j < 8; j++) {
          const dx = Math.abs(p[i].x - p[j].x),
                dy = Math.abs(p[i].y - p[j].y);
          if ((i == j - 4) || (((i != 3 && j != 6) || p[i].x < p[j].x) && ((i != 2 && j != 7) || p[i].x > p[j].x) && ((i != 0 && j != 5) || p[i].y > p[j].y) && ((i != 1 && j != 4) || p[i].y < p[j].y))) {
            dis.push(dx + dy);
            d[dis[dis.length - 1]] = [i, j];
          }
        }
      }

      let res;
      if (dis.length === 0) {
        res = [0, 4];
      } else {
        res = d[Math.min.apply(Math, dis)];
      }
      const x1 = p[res[0]].x,
            y1 = p[res[0]].y,
            x4 = p[res[1]].x,
            y4 = p[res[1]].y;
      const dx = Math.max(Math.abs(x1 - x4) / 2, 10),
            dy = Math.max(Math.abs(y1 - y4) / 2, 10);
      const x2 = [x1, x1, x1 - dx, x1 + dx][res[0]].toFixed(3),
            y2 = [y1 - dy, y1 + dy, y1, y1][res[0]].toFixed(3),
            x3 = [0, 0, 0, 0, x4, x4, x4 - dx, x4 + dx][res[1]].toFixed(3),
            y3 = [0, 0, 0, 0, y1 + dy, y1 - dy, y4, y4][res[1]].toFixed(3);
      const path = ["M", x1.toFixed(3), y1.toFixed(3), "C", x2, y2, x3, y3, x4.toFixed(3), y4.toFixed(3)].join(",");
      return path;
    };

    Raphael.fn.reconnection = function (connection, color) {
      const obj1 = connection.from,
          obj2 = connection.to;
      //Below is the Math for the path
      const path = this.createPath(obj1, obj2);
      connection.line.attr({path: path, stroke: color, fill: "none"});
    };

    Raphael.fn.connection = function (obj1, obj2, settings) {
      //Below is the Math for the path
      const path = this.createPath(obj1, obj2);
      return {
        line: this.path(path).attr({stroke: settings.lineColor, fill: "none"}).toBack(),
        from: obj1,
        to: obj2
      };
    };

    Raphael.fn.redrawPath = function (id, connections, color){
      let lines = [];
      const fromPath = tco(function(id, connections, lines){
        for(var i = 0; i < connections.length; ++i){
          if(id == connections[i].from.id){
            lines.push(connections[i]);
            fromPath(connections[i].to.id, connections, lines);
          }
        }
        return lines;
      });
      lines = fromPath(id, connections, lines);
      const toPath = tco(function(id, connections, lines){
        for(var i = 0; i < connections.length; ++i){
          if(id == connections[i].to.id){
            lines.push(connections[i]);
            toPath(connections[i].from.id, connections, lines);
          }
        }
        return lines;
      });
      lines = toPath(id, connections, lines);
      for (let i = lines.length; i--;) {
        this.reconnection(lines[i], color);
      }
    };
    
    this.paper = Raphael(this.settings.containerID);
    this.paper.canvas.style.backgroundColor = this.settings.paperColor;
    this.paper.text(this.settings.titlePosX, this.settings.titlePosY, this.settings.titleText).attr({
      "font-size": this.settings.titleFontSize,
      "font-family": this.settings.titleFontFamily,
      "font-weight": "800",
      "text-anchor": "start",
      "fill": this.settings.titleColor
    });

    this.draw();
  }

  _wrapString(string, wrap){
    const chars = string.split('');
    let newStr = '';
    let wrapCount = 0;
    $.each(chars, (i, charact) => {
      if(wrapCount < wrap){
        newStr = newStr + charact;
        wrapCount++;
      }
      else if(wrapCount >= wrap && charact.match(/[\s-/]/)){
        if(charact == ' '){
          newStr = newStr + "\n";
        }
        else{
          newStr = newStr + charact + "\n";
        }
        wrapCount = 0;
      }
      else{
        newStr = newStr + charact;
        wrapCount++;
      }
    });
    return newStr;
  }

  _centric(levels, paperY) {
    for (let i = 0, ii = levels.length; i < ii; i++) {
      const y2 = levels[i][levels[i].length - 1].rec.getBBox().y2,
            y = levels[i][0].rec.getBBox().y,
            paperYCenter = paperY/2,
            yOffset = (paperYCenter - ((y2-y)/2))-y;
      $.each(levels[i], (siblingNum, fam) => {
        fam.rec.attr({'y': fam.rec.attr().y + yOffset});
        fam.text.attr({'y': fam.text.attr().y + yOffset});   
      });
    }
  }

  draw(){
    let connections = [],
      levels = [],
      lastX = 0,
      totalastX = 0,
      totalY = 0;
    
    const iHag = this;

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
      this.paper.redrawPath(id, connections, iHag.settings.highlightColor);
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
      this.paper.redrawPath(id, connections, iHag.settings.highlightColor);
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
      this.paper.redrawPath(id, connections, iHag.settings.lineColor);
      this.paper.safari();
    };

    $.each(this.data, (levelNum, groups) => {
      //change width
      let x = lastX + 100,
        lastY = 0,
        level = [];

      if(levelNum == 0) x = 15;
      
      $.each(groups, (fam_num, group) => {
        let textColor   = this.settings.defaultTextColor,
            fillColor   = this.settings.defaultRectFillColor,
            strokeColor = this.settings.defaultRectStrokeColor,
            fillOpacity = this.settings.defaultNormOpacity;
        if(this.settings.targetSubjectID == group.id){
          textColor   = this.settings.subjectTextColor;
          fillColor   = this.settings.subjectRectFillColor;
          strokeColor = this.settings.subjectRectStrokeColor;
          fillOpacity = this.settings.subjectNormOpacity;
        };
        //change height
        let y = lastY + 50;
        if(fam_num == 0) y = 50;
        const el = this.paper.text(x, y, this._wrapString(group.name, 18)).attr({
          "font-size": "12",
          "font-family": "Luxi Sans,Helvetica,Arial,Geneva,sans-serif",
          "text-anchor": "start",
          "fill": textColor,
          "cursor": "move"
        }).drag(mouseDrag, mouseDown, mouseUp);
        el.id = `text${group.id}`;
        el.node.id = `text${group.id}`;
        if(lastX < el.getBBox().x2){
          lastX = el.getBBox().x2;
        }
        if(lastY < el.getBBox().y2){
          lastY = el.getBBox().y2;
        }
        if( totalY < el.getBBox().y2 ){
          totalY = el.getBBox().y2;
        }
        if( totalastX < el.getBBox().x2 ){
          totalastX = el.getBBox().x2;
        }
        const rec = this.paper.rect(
          el.getBBox().x -2,
          el.getBBox().y -2.5,
          el.getBBox().width  +4,
          el.getBBox().height +5,
          2
        ).attr({
          "fill": fillColor,
          "stroke": strokeColor,
          "fill-opacity": fillOpacity,
          "stroke-width": 2,
          "cursor": "move"
        }).drag(mouseDrag, mouseDown, mouseUp);
        rec.id = `rec${group.id}`;
        rec.node.id = `rec${group.id}`;
        rec.toBack();
        // Associate the elements
        rec.pair = el;
        el.pair = rec;
        level.push({'id': group.id, 'rec': rec, 'text': el});
      });
      levels.push(level);
    });

    if(totalastX+100 > this.settings.minPaperX){
      this.settings.minPaperX = totalastX+100;
    }
    if(totalY+100 > this.settings.minPaperY){
      this.settings.minPaperY = totalY+100;
    }
    
    this.paper.setSize(this.settings.minPaperX, this.settings.minPaperY);
    this.paper.setViewBox(0, 0, this.settings.minPaperX, this.settings.minPaperY, false );
    this.paper.canvas.setAttribute('preserveAspectRatio', 'xMinYMin');
    
    if(this.settings.layout == 'centric') this._centric(levels, this.settings.minPaperY);

    $.each(this.data, (level, groups) => {
      $.each(groups, (fam_num, group) => {
        $.each(group.link, (linkIndex, link) => {
          if(link != group.id){
            connections.push(this.paper.connection(this.paper.getById(`rec${group.id}`), this.paper.getById(`rec${link}`), this.settings));
          }
        });
      });
    });
    this.levels = levels;
    this.connections = connections;
  }
}