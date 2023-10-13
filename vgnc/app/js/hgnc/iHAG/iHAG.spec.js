import jQuery from 'jquery';
import MockIHAG from './iHAG-mock.js';
import IHAG from './iHAG.js';

describe('IHAG', () => {
  let iHAG, mock;
  beforeEach(() => {
    jQuery(document.body).append('<div id="group-hag" style="width: 970px"></div>');
    mock = new MockIHAG();
    iHAG = new IHAG(mock.data, mock.userSettings);
  });
  
  it('should exist', () => expect(iHAG).toBeDefined());
  describe('.constructor()', () => {
    it('should have data', () => expect(iHAG.data).toEqual(mock.data));
    it('should create a Raphael object', () => expect(iHAG.paper.constructor.name).toBe('R'));
    it('should define Raphael.fn.createPath()', () => expect(iHAG.paper.createPath).toBeDefined());
    it('should define Raphael.fn.connection()', () => expect(iHAG.paper.connection).toBeDefined());
    it('should define Raphael.fn.reconnection()', () => expect(iHAG.paper.reconnection).toBeDefined());
    it('should define Raphael.fn.redrawPath()', () => expect(iHAG.paper.redrawPath).toBeDefined());
  });

  describe('._wrapString()', () => {
    it('should create a wrapped string', () => expect(iHAG._wrapString('Mitogen-activated protein kinase cascade', 18)).toBe("Mitogen-activated protein\nkinase cascade"));
  });

  describe('._centric()', () => {
    let levels;
    beforeEach(() => {
      const text = iHAG.paper.text(10, 10, 'wibble');
      const rec = iHAG.paper.rect(10, 10, 10, 10, 2);
      levels = [[{rec: rec, text: text}]];
      iHAG._centric(levels, '100');
    });
    it('should exist',() => expect(iHAG._centric).toBeDefined());
    it('should change rec y value',  () => expect(levels[0][0].rec.attrs.y).toBe(45));
    it('should change text y value', () => expect(levels[0][0].text.attrs.y).toBe(45));
  });

  describe('.draw()', () => {
    beforeEach(() => {
      spyOn(iHAG, '_wrapString').and.callThrough();
      spyOn(iHAG.paper, 'text').and.callThrough();
      spyOn(iHAG.paper, 'rect').and.callThrough();
      spyOn(iHAG.paper, 'setSize').and.callThrough();
      spyOn(iHAG.paper, 'setViewBox').and.callThrough();
      spyOn(iHAG.paper.canvas, 'setAttribute').and.callThrough();
      spyOn(iHAG, '_centric').and.callThrough();
      spyOn(iHAG.paper, 'connection').and.callThrough();
      iHAG.draw();
    });
    it('should exist',() => expect(iHAG.draw).toBeDefined());
    it('should call ._wrapString()',() => expect(iHAG._wrapString).toHaveBeenCalled());
    it('should call .paper.text()',() => expect(iHAG.paper.text).toHaveBeenCalled());
    it('should call .paper.rect()',() => expect(iHAG.paper.rect).toHaveBeenCalled());
    it('should call .paper.setSize()',() => expect(iHAG.paper.setSize).toHaveBeenCalled());
    it('should call .paper.setViewBox()',() => expect(iHAG.paper.setViewBox).toHaveBeenCalled());
    it('should call .paper.canvas.setAttribute()',() => expect(iHAG.paper.canvas.setAttribute).toHaveBeenCalled());
    it('should call ._centric()',() => expect(iHAG._centric).toHaveBeenCalled());
    it('should call .paper.connection()',() => expect(iHAG.paper.connection).toHaveBeenCalled());
    it('should have mouse events on rects', () => {
      jQuery.each(iHAG.data, (level, groups) => {
        jQuery.each(groups, (fam_num, group) => {
          jQuery.each(group.link, (linkIndex, link) => {
            if(link != group.id){
              expect(iHAG.paper.getById(`rec${group.id}`).events).toBeDefined();
            }
          });
        });
      });
    });
    it('should have mouse events on texts', () => {
      jQuery.each(iHAG.data, (level, groups) => {
        jQuery.each(groups, (fam_num, group) => {
          jQuery.each(group.link, (linkIndex, link) => {
            if(link != group.id){
              expect(iHAG.paper.getById(`text${group.id}`).events).toBeDefined();
            }
          });
        });
      });
    });
    it('should create the expected svg', () => {
      let recieved = iHAG.paper.canvas.outerHTML;
      let expected = mock.completeCanvas;
      recieved = recieved.replace(/ /g,"");
      recieved = recieved.replace(/&quot;Arial&quot;/g, "");
      recieved = recieved.replace(expected, "");
      expect(recieved).toEqual("");
      
      console.log(recieved);
    });
  });
  describe('Raphael.fn', () => {
    let connection, rectA, rectB, settings;
    
    beforeEach(() => {
      spyOn(iHAG.paper, 'createPath').and.callThrough();
      spyOn(iHAG.paper, 'path').and.callThrough();
      iHAG.draw();
      rectA = iHAG.paper.getById(`rec${iHAG.data[0][0].id}`);
      rectB = iHAG.paper.getById(`rec${iHAG.data[1][0].id}`);
      settings = {lineColor: '#000'};
      connection = iHAG.paper.connection(rectA, rectB, settings);      
    });

    describe('Raphael.fn.createPath()', () => {
      it('should exist', () => expect(iHAG.paper.createPath).toBeDefined());
      it('should create a path', () => expect(iHAG.paper.createPath(rectA, rectB)).toBe('M,155.000,82.100,C,202.000,82.100,202.000,82.100,249.000,82.100'));
    });

    describe('Raphael.fn.connection()', () => {
      it('should exist', () => expect(iHAG.paper.connection).toBeDefined());
      it('should call createPath()', () => expect(iHAG.paper.createPath).toHaveBeenCalled());
      it('should call path()', () => expect(iHAG.paper.path).toHaveBeenCalled());

    });

    describe('Raphael.fn.reconnection()', () => {
      beforeEach(() => {
        iHAG.paper.reconnection(connection, '#000');
      });
      it('should exist', () => expect(iHAG.paper.reconnection).toBeDefined());
      it('should call createPath()', () => expect(iHAG.paper.createPath).toHaveBeenCalled());
    });

    describe('Raphael.fn.redrawPath()', () => {
      beforeEach(() => {
        spyOn(iHAG.paper, 'reconnection').and.callThrough();
        iHAG.paper.redrawPath('rec654', connection, '#444');
      });
      it('should exist', () => expect(iHAG.paper.redrawPath).toBeDefined());
      it('should call reconnection', () => expect(iHAG.paper.reconnection).toBeDefined());
    });
  });
});