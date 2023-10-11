import PfamDomDraw from './pfam-dom-draw.js';
import jQuery from 'jquery';
import MockPfam from './pfam-data-mock.js';

const mockPfam = new MockPfam();
const pfamRes = mockPfam.result;

describe('PfamDomDraw', () => {
  let pfamDomDraw;
  
  beforeEach(() => {
    pfamDomDraw = new PfamDomDraw('MAP3K1', 'Q13233', {spinnerColor: '#003366'});
    jQuery(document.body).append('<div class="pfamDomDrawContainer" style="width: 970px"></div>');
  });
  
  it('should exist', () => expect(pfamDomDraw).toBeDefined());

  describe('.constructor()', () => {
    it('should have the gene variable set', () => expect(pfamDomDraw.gene).toBe('MAP3K1'));
    it('should have the gene variable set', () => expect(pfamDomDraw.uniprot).toBe('Q13233'));
    it('should set settings options', () => expect(pfamDomDraw.settings).toEqual({spinnerColor: '#003366'}));
    it('should create default settings options if none provided', () => {
      const newPfamDomDraw = new PfamDomDraw('MAP3K1', 'Q13233');
      expect(newPfamDomDraw.settings).toEqual({spinnerColor: '#000'});
    });
    it('should have bVersion set to 999', () => expect(pfamDomDraw.bVersion).toBe(999));
    it('should have a document', () => expect(pfamDomDraw._document).toBeDefined());
  });

  describe('._getRGBComponents()', () => {
    it('should create RGB color object', () => expect(pfamDomDraw._getRGBComponents("#2dcf00")).toEqual({R: 45, G: 207, B: 0}));
  });

  describe('._idealTextColor()', () => {
    it('should say ideal text should be white if black', () => expect(pfamDomDraw._idealTextColor("#000000")).toBe('#ffffff'));
    it('should say ideal text should be black if white', () => expect(pfamDomDraw._idealTextColor("#ffffff")).toBe('#000000'));
  });

  describe('._create_paper()', () => {
    let paper;
    beforeEach(() => {
      jQuery(document.body).append('<div id="draw0"></div>');
      spyOn(jQuery.fn, 'click').and.callThrough();
      paper = pfamDomDraw._create_paper('draw0', 756, 2);
    });
    afterEach(() => {
      jQuery('div#draw0').remove();
    });
    it('should create a paper object', () => expect(paper.constructor.name).toBe('R') );
    it('should set click events on gene symbol and protein text', () => expect(jQuery.fn.click).toHaveBeenCalledTimes(2));
    it('should create the expected html', () => expect(paper.canvas.outerHTML).toBe(mockPfam.paper.newPaper));
  });

  describe('._create_dom()', () => {
    let dom;
    beforeEach(() => {
      jQuery(document.body).append('<div id="draw0"></div>');
      spyOn(jQuery.fn, 'qtip').and.callThrough();
      spyOn(jQuery.fn, 'click').and.callThrough();
      const paper = pfamDomDraw._create_paper('draw0', 756, 2);
      dom = pfamDomDraw._create_dom(paper, mockPfam.region, 'dom0-0', 2);
    });
    it('should create a raphael object', () => expect(dom).toBeDefined() );
    it('should add qtips', () => expect(jQuery.fn.qtip).toHaveBeenCalled());
    it('should add click event', () => expect(jQuery.fn.click).toHaveBeenCalled());
    it('should create the expected html', () => expect(dom.paper.canvas.outerHTML).toEqual(mockPfam.paper.dom));
  });

  describe('._draw_protein()', () => {
    beforeEach(() => {
      spyOn(jQuery.fn, "spinner").and.callThrough();
      spyOn(jQuery, 'getJSON').and.callFake( (url, success) => {
        success(pfamRes);
        return {
          fail: function() {}
        }
      });
      spyOn(pfamDomDraw, '_create_paper').and.callThrough();
      spyOn(pfamDomDraw, '_create_dom').and.callThrough();
      spyOn(jQuery.fn, 'mCustomScrollbar').and.callThrough();
      spyOn(jQuery.fn, 'remove').and.callThrough();
      pfamDomDraw._draw_protein(0, jQuery('.pfamDomDrawContainer'));
    });
    it('should append div#draw0', () => expect(jQuery('.pfamDomDrawContainer div#draw0').length).toBeTruthy());
    it('should activate a spinner', () => expect(jQuery.fn.spinner).toHaveBeenCalled());
    it('should create a paper object', () => expect(pfamDomDraw._create_paper).toHaveBeenCalledTimes(1));
    it('should create domain objects', () => expect(pfamDomDraw._create_dom).toHaveBeenCalledTimes(1));
    it('should set svg dimentions', () => {
      expect(jQuery('div#draw0 svg').attr('width')).toBe('776');
      expect(jQuery('div#draw0 svg').attr('height')).toBe('48');
      expect(jQuery('div#draw0 svg').css('left')).toBe('477px');
      expect(jQuery('div#draw0 svg').css('margin-left')).toBe('-388px');
    });
    it('should remove the spinner', () => expect(jQuery.fn.remove).toHaveBeenCalled());
    it('should set the div#draw0 height', () => expect(jQuery('div#draw0').css('height')).toBe('70px'));
  });

  describe('.pfam_doms()', () => {
    var el, myPlugin;

    beforeEach(() => {
      spyOn(pfamDomDraw, '_draw_protein');
      pfamDomDraw.pfam_doms();
    });

    it('should call ._draw_protein() for each container', () => {
      expect(pfamDomDraw._draw_protein).toHaveBeenCalled();
    });
  });
});