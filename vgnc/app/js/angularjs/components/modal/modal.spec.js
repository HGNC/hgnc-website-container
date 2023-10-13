import angular from 'angular';
import 'angular-mocks';
import './../../config/app.templates';
import './../index.js';

const jasmine = window.jasmine;

describe('Modal service/component', () => {
  let Service, injector;

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));

  beforeEach(angular.mock.inject((Modal, $injector) => {
    Service = Modal;
    injector = $injector;
  }));

  it('should exist', () => expect(Service).toBeDefined());

  it('should have a $uibModal set', () => expect(Service._$uibModal).toBeDefined());

  describe('.open()', () => {

    let fakeModal, modalOptions, actualOptions, settings, Ctrl;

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

      settings = {
        size: 'lg',
        templUrl: 'components/modal/default-modal.html',
        title: 'TEST',
        content: 'TEST'
      }

      modalOptions = {
        animation: false,
        templateUrl: settings.templUrl,
        controller: 'ModalCtrl',
        controllerAs: 'modal',
        size: settings.size,
        resolve: {
          args: settings
        }
      };

      spyOn(Service._$uibModal, 'open').and.callFake(function(options){
        actualOptions = options;
        return fakeModal;
      });

      const $controller = injector.get('$controller');
      const $rootScope = injector.get('$rootScope');
      Ctrl = $controller('ModalCtrl', {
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

    it('should open a modal', () => {
      Service.open(settings);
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