import jQuery from 'jquery';
import MockMapper from './hgnc-gene-group-mapper-mock.js';
import GGMap from './hgnc-gene-group-mapper.js';

describe('GGMap', () => {
  let ggMap, mock;
  beforeEach(() => {
    jQuery(document.body).append('<div id="group-hag"></div>');
    mock = new MockMapper();
    ggMap = new GGMap('group-hag', mock.userSettings, 654);
  });

  it('should exist', () => expect(ggMap).toBeDefined());

  describe('.constructor()', () => {
    it('should store jQuery', () => expect(ggMap._jQuery).toBeDefined());

    it('should have the correct div ID', () => expect(ggMap.id).toBe('group-hag'));
    
    it('should have the correct group ID', () => expect(ggMap.groupID).toBe(654));
    
    it('should have the correct settings', () => {
      for (var property in mock.userSettings) {
        if (mock.userSettings.hasOwnProperty(property)) {
          if(property !== 'targetSubjectID' && property !== 'containerID'){
            expect(ggMap.settings[property]).toEqual(mock.userSettings[property]);
          }
        }
      }
    });


  });

  describe('._draw()', () => {

    it('should exist', () => expect(ggMap._draw).toBeDefined());

    it("should call spinner", function() {
      spyOn(jQuery.fn, 'spinner').and.callThrough();
      ggMap = new GGMap('group-hag', mock.userSettings, 654);
      expect(jQuery.fn.spinner).toHaveBeenCalled();
    });

    it("should call getJSON", function() {
      spyOn(jQuery, 'getJSON').and.callThrough();
      ggMap = new GGMap('group-hag', mock.userSettings, 654);
      expect(jQuery.getJSON).toHaveBeenCalled();
    });

    it('should create the map', () => expect(ggMap._jQuery('svg').length).toBeTruthy());

  });
  
});