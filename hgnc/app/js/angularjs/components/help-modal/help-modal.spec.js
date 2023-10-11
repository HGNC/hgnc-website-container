import angular from 'angular';
import 'angular-mocks';
import './../../config/app.templates';
import './../index.js';

const jasmine = window.jasmine;

describe('Help-modal service/component', () => {
  let Service, httpBackend, injector;

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));

  beforeEach(angular.mock.inject((HelpModal, $injector) => {
    Service = HelpModal;
    httpBackend = $injector.get('$httpBackend');
    injector = $injector;
  }));

  it('should exist', () => expect(Service).toBeDefined());

  it('should have a $uibModal set', () => expect(Service._$uibModal).toBeDefined());

  it('should have a $exceptionHandler set', () => expect(Service._$exceptionHandler).toBeDefined());

  describe('.open()', () => {
    let settings, helpPage, appSymDiv, actualOptions, modalOptions, fakeModal, Ctrl;

    beforeEach( () =>{
      
      fakeModal = {
        result: {
          then: function (confirmCallback, cancelCallback) {
            //Store the callbacks for later when the user clicks on the OK or Cancel button of the dialog
            this.confirmCallBack = confirmCallback;
            this.cancelCallback = cancelCallback;
          }
        },
        close: function (item) {
          //The user clicked OK on the modal dialog, call the stored confirm callback with the selected item
          this.result.confirmCallBack(item);
        },
        dismiss: function (type) {
          //The user clicked cancel on the modal dialog, call the stored cancel callback
          this.result.cancelCallback(type);
        }
      };
      
      modalOptions = {
        animation: false,
        templateUrl: 'components/help-modal/help-modal.html',
        controller: 'HelpModalCtrl',
        controllerAs: 'helpModal',
        resolve: {
          args: {
            title: 'Approved symbol',
            content: appSymDiv
          }
        }
      };

      settings = {title: 'Approved symbol', data: appSymDiv, event: {currentTarget: {href: '/help/symbol-report/index.html#app_sym'}}};

      spyOn(Service._$uibModal, 'open').and.callFake(function(options){
          actualOptions = options;
          return fakeModal;
      });
      
      helpPage = [
        '<!DOCTYPE html>',
        '<html lang="en" class="no-js">',
          '<head>',
            '<meta http-equiv="Content-Type" content="text/html; charset=utf-8">',
            '<meta name="viewport" content="width=device-width, initial-scale=1">',
            '<title>Symbol report help | HUGO Gene Nomenclature Committee</title>',
          '</head>',
          '<body>',
            '<div class="page">',
              '<div id="main" class="container">',
                '<h1 class="title">Symbol report help</h1>',
                '<h2 id="tocAnchor-1-2">Core Data fields</h2>',
                '<div id="app_sym">',
                  '<h3>',
                    '<a name="app_sym" id="app_sym"></a>Approved symbol',
                  '</h3>',
                  '<p>',
                    'The official gene symbol approved by the HGNC, which is a short abbreviated form of the gene ',
                    'name. Symbols are approved in accordance with the Guidelines for Human Gene Nomenclature ',
                    '(please refer to our <a href="/about/guidelines">guidelines</a> page).',
                  '</p>',
                '</div>',
                '<div id="app_name">',
                  '<h3><a name="app_name" id="app_name"></a>Approved name</h3>',
                  '<p>',
                    'The full gene name approved by the HGNC; corresponds to the approved symbol above.',
                  '</p>',
                '</div>',
              '</div>',
              '<hgnc-footer></hgnc-footer>',
            '</div>',
          '</body>',
        '</html>'
      ].join('');
      appSymDiv = [
        '<div id="app_sym">',
          '<h3>',
            '<a name="app_sym" id="app_sym"></a>Approved symbol',
          '</h3>',
          '<p>',
            'The official gene symbol approved by the HGNC, which is a short abbreviated form of the gene name. ',
            'Symbols are approved in accordance with the Guidelines for Human Gene Nomenclature (please refer to ',
            'our <a href="/about/guidelines">guidelines</a> page).',
          '</p>',
        '</div>'
      ].join('');

      const $controller = injector.get('$controller');
      const $rootScope = injector.get('$rootScope');
      Ctrl = $controller('HelpModalCtrl', {
        $scope: $rootScope.$new(),
        $uibModalInstance: {
          close: jasmine.createSpy('modalInstance.close'),
          dismiss: jasmine.createSpy('modalInstance.dismiss'),
          result: {
            then: jasmine.createSpy('modalInstance.result.then')
          }
        },
        args: {
          title: 'TEST',
          content: 'TEST'
        }
      });
    });

    it('should have a method called open()', () => expect(Service.open).toBeDefined());

    it('should use _getHelp() and return a div for app_sym', () => {
      var $scope = {};
      Service._getHelp('/help/symbol-report/index.html#app_sym')
        .then((data) => {
          $scope.valid = true;
          $scope.response = data;
        }).catch((error) => {
          $scope.valid = false;
        });

      httpBackend
        .when('GET', '/help/symbol-report/index.html')
        .respond(200, helpPage);

      httpBackend.flush();

      expect($scope.valid).toBe(true);
      expect($scope.response).toEqual(appSymDiv);
    });

    it('should call _getHelp() from within open()',() => {
      spyOn(Service, '_getHelp').and.callThrough();
      Service.open(settings);
      expect(Service._getHelp).toHaveBeenCalledWith('/help/symbol-report/index.html#app_sym');
    });

    it('should open a modal', () => {
      Service._openModal('Approved symbol', appSymDiv);
      expect(Service._$uibModal.open).toHaveBeenCalledWith(modalOptions);
    });

    it('should instantiate the modal controller properly', function () {
      expect(Ctrl).not.toBeUndefined();
    });

    it('should be able to close the modal', () => {
      Ctrl.ok();
      expect(Ctrl._$uibModalInstance.close).toHaveBeenCalled();
    });

    it('should be able to cancel the modal', () => {
      Ctrl.cancel();
      expect(Ctrl._$uibModalInstance.dismiss).toHaveBeenCalled();
    });
  });
});