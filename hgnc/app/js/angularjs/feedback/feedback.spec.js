import angular from 'angular';
import 'angular-mocks';
import 'angular-no-captcha';
import 'jquery';
import 'bootstrap';
import './../../main';
import './../config/app.constants';
import './../config/app.config';
import './../config/app.templates';
import './../components';

import './index.js';

//FEEDBACK SERVICE
describe('Feedback service', () => {
  let Service, httpBackend;
  beforeEach(angular.mock.module('hgnc.feedback'));

  beforeEach(angular.mock.inject((Feedback, $httpBackend) => {
    Service = Feedback;
    httpBackend = $httpBackend;
  }));

  it('should exist', () => expect(Service).toBeDefined());

  describe('.submit()', () => {
    it('should exist', () => expect(Service.submit).toBeDefined());

    it('should POST', () => {
      const data = 'OK';
      const params = {
        name:               'Kris Gray',
        email:              'kris@ebi.ac.uk',
        message:            'Testing 123',
        newsletter:         'Yes',
        gRecaptchaResponse: 'Bonza'
      };
      httpBackend.whenPOST('/cgi-bin/contact/feedback').respond(data);
      Service.submit(params).then((data) => {
        expect(data).toEqual('OK');
      }).catch((error) => {
        console.error(error);
      });
    });
  });
});

//FEEDBACK CTRL
describe('Feedback controller', () => {
  let $controller, Ctrl, scope, $q;

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));
  beforeEach(angular.mock.module('hgnc.feedback'));

  beforeEach(angular.mock.inject((_$rootScope_, _$controller_, _$q_) => {
    $controller = _$controller_;
    $q = _$q_;
    scope = _$rootScope_.$new();
    scope.noCaptchaCtrl = {
      reset: () => true
    };
  }));

  beforeEach(function() {
    Ctrl = $controller('FeedbackCtrl', { $scope: scope });
  });

  it('should exist', () => expect(Ctrl).toBeDefined());
  it('should have a feedback service', () => expect(Ctrl._Feedback).toBeDefined());
  it('should have a modal service', () => expect(Ctrl._Modal).toBeDefined());
  it('should have the correct defaults set', () => {
    expect(Ctrl.name).toEqual('');
    expect(Ctrl.email).toEqual('');
    expect(Ctrl.message).toEqual('');
    expect(Ctrl.newsletter).toEqual(false);
    expect(Ctrl.captchaError).toEqual(false);
  });


  describe('resetForm()', () => {
    it('should exist', () => expect(Ctrl.resetForm).toBeDefined());

    it('should reset', () => {
      spyOn(scope, '$broadcast').and.callThrough();
      spyOn(scope.noCaptchaCtrl, 'reset');
      Ctrl.resetForm();
      expect(scope.$broadcast).toHaveBeenCalled();
      expect(scope.noCaptchaCtrl.reset).toHaveBeenCalled();
      expect(Ctrl.name).toEqual('');
      expect(Ctrl.email).toEqual('');
      expect(Ctrl.message).toEqual('');
      expect(Ctrl.newsletter).toEqual(false);
      expect(Ctrl.captchaError).toEqual(false);
    });
  });

  describe('successModal()', () => {
    it('should exist', () => expect(Ctrl.successModal).toBeDefined());
    it('should open', () => {
      spyOn(Ctrl._Modal, 'open');
      Ctrl.successModal({
        title: 'test',
        content: 'test' 
      });
      expect(Ctrl._Modal.open).toHaveBeenCalled();
    });
  });

  describe('failModal()', () => {
    it('should exist', () => expect(Ctrl.failModal).toBeDefined());
    it('should open', () => {
      spyOn(Ctrl._Modal, 'open');
      Ctrl.failModal({
        title: 'test',
        content: 'test' 
      });
      expect(Ctrl._Modal.open).toHaveBeenCalled();
    });
  });

  describe('send()', () => {
    it('should exist', () => expect(Ctrl.send).toBeDefined());
    it('should send', () => {
      scope.gRecaptchaResponse = true;
      scope.feedbackForm = {$valid: true};
      spyOn(scope, '$broadcast').and.callThrough();
      spyOn(Ctrl._Feedback, 'submit').and.callFake( () => $q.resolve('OK'));
      Ctrl.send();
      expect(scope.$broadcast).toHaveBeenCalled();
      expect(Ctrl._Feedback.submit).toHaveBeenCalled();
    });

    it('should error if no recaptcha', () => {
      scope.gRecaptchaResponse = false;
      scope.feedbackForm = {$valid: true};
      Ctrl.send();
      expect(Ctrl.captchaError).toBeTruthy();
    });

    it('should error if no recaptcha and form invalid', () => {
      scope.gRecaptchaResponse = false;
      scope.feedbackForm = {$valid: false};
      Ctrl.send();
      expect(Ctrl.captchaError).toBeTruthy();
    });

    it('should error if form invalid', () => {
      scope.gRecaptchaResponse = true;
      scope.feedbackForm = {$valid: false};
      spyOn(Ctrl, '_$exceptionHandler');
      Ctrl.send();
      expect(Ctrl._$exceptionHandler).toHaveBeenCalled();
    });

  });

});

//FEEDBACK CONFIG
describe('Feedback config', function(){

  var noCAPTCHAProvider;

  beforeEach(() => {
      angular.mock.module('noCAPTCHA', (_noCAPTCHAProvider_) => {
        noCAPTCHAProvider = _noCAPTCHAProvider_;
        spyOn(noCAPTCHAProvider, 'setSiteKey').and.callThrough();
      });
      angular.mock.module('hgnc.feedback');
  });

  beforeEach(function(){
    angular.mock.inject();
  });

  it('should set noCAPTCHA site key', function() {
    expect(noCAPTCHAProvider.setSiteKey).toHaveBeenCalled();
  });
});