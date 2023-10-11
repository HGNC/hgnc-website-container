import angular from 'angular';
import 'angular-mocks';
import jQuery from 'jquery';
import 'bootstrap';
import './../../main';
import './../config/app.constants';
import './../config/app.config';
import './../config/app.templates';
import './../components';

import formFields from './custom-downloads.constant';
import './index.js';

describe('Custom downloads controller', () => {
  let $controller, scope, Ctrl;

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));
  beforeEach(angular.mock.module('hgnc.customDownloads'));

  beforeEach(angular.mock.inject((_$rootScope_, _$controller_) => {
    $controller = _$controller_;
    scope = _$rootScope_.$new();
  }));

  beforeEach(() => {
    Ctrl = $controller('CustomDownloadsCtrl', { $scope: scope });
  });

  describe('constructor()', () => {
    let attrLookUp, attrTable;
    beforeEach(() => {
      attrLookUp = {};
      attrTable = [];
      for (let i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
        attrLookUp[formFields.ATTRIBUTES.HGNC[i].value] = true;
        attrTable.push(formFields.ATTRIBUTES.HGNC[i]);
      }
      for (let i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
        attrLookUp[formFields.ATTRIBUTES.EXTERNAL[i].value] = true;
        attrTable.push({
          name:  formFields.ATTRIBUTES.EXTERNAL[i].name,
          value: formFields.ATTRIBUTES.EXTERNAL[i].value
        });
      }
    });

    it('should exist', () => expect(Ctrl).toBeDefined());

    it('should have a $location set', () => expect(Ctrl._$location).toBeDefined());

    it('should have a $window set', () => expect(Ctrl._$window).toBeDefined());
    
    it('should have a formFields set', () => expect(Ctrl._formFields).toEqual(formFields));

    it('should have a NgTableParams set', () => expect(Ctrl.tableParams).toBeDefined());
    
    it('should have a Modal set', () => expect(Ctrl._Modal).toBeDefined());
    
    it('should have a HelpModal set', () => expect(Ctrl._HelpModal).toBeDefined());

    it('should have a chromosomes set', () => expect(Ctrl.chromosomes).toEqual(formFields.CHROMOSOMES.HUMAN));
    it('should have a statuses set', () => expect(Ctrl.statuses).toEqual(formFields.STATUSES));
    it('should have a order_by set', () => expect(Ctrl.order_by).toEqual(formFields.ORDER_BY));
    it('should have a hgncAttributes set', () => expect(Ctrl.hgncAttributes).toEqual(formFields.ATTRIBUTES.HGNC));
    it('should have a externalAttributes set', () => expect(Ctrl.externalAttributes).toEqual(formFields.ATTRIBUTES.EXTERNAL));
    it('should have a output set', () => expect(Ctrl.output).toEqual(formFields.OUTPUT));

    it('should have a attrLookUp set', () => expect(Ctrl.attrLookUp).toEqual(attrLookUp));
    it('should have a attrTable set', () => expect(Ctrl.attrTable).toEqual(attrTable));
    it('should have a hgncAttrsToggleText set', () => expect(Ctrl.hgncAttrsToggleText).toBe('Select all'));
    it('should have a extAttrsToggleText set', () => expect(Ctrl.extAttrsToggleText).toBe('Select all'));

    it('should call reset()', () => expect(Ctrl.query).toBeDefined());
  });

  describe('.openHelp()', () => {
    let config;
    beforeEach(() => {
      spyOn(Ctrl._HelpModal, 'open').and.callThrough();
      config =  {event: {currentTarget: {href: '/help/custom-downloads/#gd_hgnc_id'}}, title: 'Custom downloads help'};
    });

    it('should exist', () => expect(Ctrl.openHelp).toBeDefined());
    
    it('should call HelpModal.open()', () => {
      Ctrl.openHelp(config);
      expect(Ctrl._HelpModal.open).toHaveBeenCalledWith(config);
    });
  });

  describe('_createURI()', () => {
    it('should exist', () => expect(Ctrl._createURI).toBeDefined());
    it('', () => {
      Ctrl.query = {attrs: {gd_hgnc_id: 1}, output: 'Make URL'};
    });
  });

  describe('.submit()', () => {
    beforeEach(() => {
      spyOn(Ctrl._Modal, 'open');
      spyOn(Ctrl, '_createURI').and.callThrough();
      Ctrl._$window = {location: {href: ''}};
    });

    it('should exist', () => expect(Ctrl.submit).toBeDefined());
    it('should produce an error modal if no attributes selected', () => {
      Ctrl.query = {attrs: null};
      Ctrl.submit();
      expect(Ctrl._Modal.open).toHaveBeenCalledWith({
        content: 'Cannot submit without any column data attributes.',
        title: 'Error'
      });
    });
    it('should create a url if requested', () => {
      Ctrl.query = {attrs: {gd_hgnc_id: '1'}, output: 'Make URL'};
      Ctrl.submit();
      expect(Ctrl._createURI).toHaveBeenCalledWith(Ctrl.query);
      expect(Ctrl._Modal.open).toHaveBeenCalledWith({
        title: 'URL for your query',
        templUrl: 'components/modal/query-url.html',
        qurl: '/cgi-bin/download/custom?col=gd_hgnc_id&format=text&submit=submit'
      });
    });
    it('should create a url and download the data if requested', () => {
      Ctrl.query = {attrs: {gd_hgnc_id: '1'}, output: 'Text'};
      Ctrl.submit();
      expect(Ctrl._createURI).toHaveBeenCalledWith(Ctrl.query);
      expect(Ctrl._$window.location.href).toBe('/cgi-bin/download/custom?col=gd_hgnc_id&format=text&submit=submit');
    });
  });

  describe('._parseURI()', () => {
    let params, query;
    beforeEach(() => {
      params = {
        col: ['gd_hgnc_id', 'gd_app_sym'],
        status: 'Approved',
        chr: '7',
        where: 'gd_app_sym = \'BRAF\'',
        order_by: 'gd_hgnc_id',
        format: 'text',
        limit: '1',
        hgnc_dbtag: 'on',
        submit: 'submit'
      };
      query = {
        order_by: Ctrl.order_by[1],
        output: Ctrl.output[0],
        attrs: {
          gd_hgnc_id: '1',
          gd_app_sym: '1',
          gd_app_name: '1',
          gd_status: '1',
          gd_prev_sym: '1',
          gd_aliases: '1',
          gd_pub_chrom_map: '1',
          gd_pub_acc_ids: '1',
          gd_pub_refseq_ids: '1'
        },
        prefix: '1',
        status: {
          Approved: '1',
          'Entry Withdrawn': '1'
        }
      };

      spyOn(jQuery, 'isEmptyObject').and.callThrough();
    });

    it('should exist', () => expect(Ctrl._parseURI).toBeDefined());

    it('should return defaults if no parameters', () => {
      const res = Ctrl._parseURI({}, query);
      expect(res).toEqual(query);
    });

    it('should parse the parameters correctly', () => {
      const altQuery = Ctrl._parseURI(params, query);
      expect(altQuery.attrs).toEqual({
        gd_hgnc_id: '1',
        gd_app_sym: '1'
      });
      expect(altQuery.status).toEqual({
        Approved: '1'
      });
      expect(altQuery.chrs).toEqual({
        7: '1'
      });
      expect(altQuery.where).toBe('gd_app_sym = \'BRAF\'');
      expect(altQuery.order_by).toEqual({ name: 'HGNC ID', value: 'gd_hgnc_id' });
      expect(altQuery.limit).toBe(1);
      expect(altQuery.prefix).toBe('1');
      expect(altQuery.submit).toBe('1');
    });

  });

  describe('.reset()', () => {
    beforeEach(() => {
      spyOn(Ctrl._$location, 'search').and.returnValue({
        col: ['gd_hgnc_id', 'gd_app_sym', 'gd_app_name', 'gd_status', 'gd_prev_sym', 'gd_aliases', 'gd_pub_chrom_map', 'gd_pub_acc_ids', 'gd_pub_refseq_ids'],
        status: ['Approved', 'Entry Withdrawn'],
        chr: '7',
        where: 'gd_app_sym = \'BRAF\'',
        order_by: 'gd_hgnc_id',
        format: 'text',
        limit: '1',
        hgnc_dbtag: 'on',
        submit: 'submit'
      });
      spyOn(Ctrl, '_parseURI').and.callThrough();
      spyOn(Ctrl, 'submit');
    });

    it('should exist', () => expect(Ctrl.reset).toBeDefined());
    it('should call $location.search()', () => {
      Ctrl.reset();
      expect(Ctrl._$location.search).toHaveBeenCalled()
    });
    it('should call ._parseURI() and create a query', () => {
      Ctrl.reset();
      expect(Ctrl._parseURI).toHaveBeenCalled();
      expect(Ctrl.query).toEqual({
        order_by: {
          name: 'HGNC ID',
          value: 'gd_hgnc_id'
        },
        output: 'Text',
        attrs: {
          gd_hgnc_id: '1',
          gd_app_sym: '1',
          gd_app_name: '1',
          gd_status: '1',
          gd_prev_sym: '1',
          gd_aliases: '1',
          gd_pub_chrom_map: '1',
          gd_pub_acc_ids: '1',
          gd_pub_refseq_ids: '1'
        },
        prefix: '1',
        status: {
          Approved: '1',
          'Entry Withdrawn': '1'
        },
        chrs: { 7: '1' },
        where: 'gd_app_sym = \'BRAF\'',
        limit: 1,
        submit: '1'
      });
    });
    it('should call .submit() if requested', () => {
      Ctrl.reset();
      expect(Ctrl.submit).toHaveBeenCalled();
    });
  });

  describe('.toggleHGNCAttrs()', () => {
    it('should exist', () => expect(Ctrl.toggleHGNCAttrs).toBeDefined());
    it('should remove all attributes if "deselect all"', () => {
      Ctrl.hgncAttrsToggleText = 'Deselect all';
      Ctrl.toggleHGNCAttrs();
      expect(Ctrl.query.attrs).toEqual({});
    });
    it('should add all attributes if "select all"', () => {
      Ctrl.hgncAttrsToggleText = 'Select all';
      const query = {attrs: {}};
      for (let i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
        query.attrs[formFields.ATTRIBUTES.HGNC[i].value] = '1';
      }
      Ctrl.toggleHGNCAttrs();
      expect(Ctrl.query.attrs).toEqual(query.attrs);
    });
  });

  describe('.toggleExtAttrs()', () => {
    let query;
    beforeEach(() => {
      query = {
        attrs: {
          gd_hgnc_id: '1',
          gd_app_sym: '1',
          gd_app_name: '1',
          gd_status: '1',
          gd_prev_sym: '1',
          gd_aliases: '1',
          gd_pub_chrom_map: '1',
          gd_pub_acc_ids: '1',
          gd_pub_refseq_ids: '1'
        }
      };
    });
    it('should exist', () => expect(Ctrl.toggleExtAttrs).toBeDefined());
    it('should remove all attributes if "deselect all"', () => {
      Ctrl.extAttrsToggleText = 'Deselect all';
      Ctrl.toggleExtAttrs();
      expect(Ctrl.query.attrs).toEqual(query.attrs);
    });
    it('should add all attributes if "select all"', () => {
      Ctrl.extAttrsToggleText = 'Select all';
      
      for (let i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
        query.attrs[formFields.ATTRIBUTES.EXTERNAL[i].value] = '1';
      }
      Ctrl.toggleExtAttrs();
      expect(Ctrl.query.attrs).toEqual(query.attrs);
    });
  });
});