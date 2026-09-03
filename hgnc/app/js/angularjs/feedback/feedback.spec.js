import angular from 'angular';
import 'angular-mocks';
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

  const grecaptchaMock = {
    enterprise: {
      ready: (fn) => fn(),
      execute: () => Promise.resolve('enterprise-token')
    }
  };

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));
  beforeEach(angular.mock.module('hgnc.feedback'));

  beforeEach(angular.mock.inject((_$rootScope_, _$controller_, _$q_) => {
    $controller = _$controller_;
    $q = _$q_;
    scope = _$rootScope_.$new();
    window.grecaptcha = grecaptchaMock;
    spyOn(grecaptchaMock.enterprise, 'execute').and.callThrough();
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
    expect(Ctrl.spin).toEqual(false);
  });

  describe('resetForm()', () => {
    it('should exist', () => expect(Ctrl.resetForm).toBeDefined());

    it('should reset', () => {
      spyOn(scope, '$broadcast').and.callThrough();
      Ctrl.name = 'x';
      Ctrl.email = 'x';
      Ctrl.message = 'x';
      Ctrl.newsletter = true;
      Ctrl.resetForm();
      expect(scope.$broadcast).toHaveBeenCalled();
      expect(Ctrl.name).toEqual('');
      expect(Ctrl.email).toEqual('');
      expect(Ctrl.message).toEqual('');
      expect(Ctrl.newsletter).toEqual(false);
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

  // The controller chains .then(...).catch(...) on the native execute()
  // promise, so rejections surface two microtask ticks after send().
  const settle = () => Promise.resolve().then(() => Promise.resolve());

  describe('send()', () => {
    it('should exist', () => expect(Ctrl.send).toBeDefined());

    it('should execute recaptcha then submit the token', (done) => {
      scope.feedbackForm = {$valid: true};
      spyOn(scope, '$broadcast').and.callThrough();
      spyOn(Ctrl._Feedback, 'submit').and.callFake( () => $q.resolve('OK'));
      Ctrl.send();
      Promise.resolve().then(() => {
        expect(grecaptchaMock.enterprise.execute).toHaveBeenCalledWith(
          jasmine.any(String), {action: 'feedback'});
        expect(Ctrl._Feedback.submit).toHaveBeenCalled();
        const params = Ctrl._Feedback.submit.calls.mostRecent().args[0];
        expect(params['g-recaptcha-response']).toEqual('enterprise-token');
        done();
      });
    });

    it('should show a failure modal when grecaptcha is unavailable', () => {
      delete window.grecaptcha;
      scope.feedbackForm = {$valid: true};
      spyOn(Ctrl._Feedback, 'submit');
      spyOn(Ctrl._Modal, 'open');
      Ctrl.send();
      expect(Ctrl._Feedback.submit).not.toHaveBeenCalled();
      expect(Ctrl._Modal.open).toHaveBeenCalled();
      expect(Ctrl.spin).toEqual(false);
    });

    it('should not execute recaptcha when the form is invalid', () => {
      scope.feedbackForm = {$valid: false};
      spyOn(Ctrl, '_$exceptionHandler');
      Ctrl.send();
      expect(grecaptchaMock.enterprise.execute).not.toHaveBeenCalled();
      expect(Ctrl._$exceptionHandler).toHaveBeenCalled();
    });

    it('should show a failure modal when recaptcha cannot be executed', (done) => {
      grecaptchaMock.enterprise.execute.and.returnValue(Promise.reject(new Error('no script')));
      scope.feedbackForm = {$valid: true};
      spyOn(Ctrl._Feedback, 'submit');
      spyOn(Ctrl._Modal, 'open');
      spyOn(Ctrl, '_$exceptionHandler');
      Ctrl.send();
      expect(Ctrl.spin).toEqual(true);
      settle().then(() => {
        expect(Ctrl._Feedback.submit).not.toHaveBeenCalled();
        expect(Ctrl._Modal.open).toHaveBeenCalled();
        expect(Ctrl.spin).toEqual(false);
        done();
      });
    });

    it('should open the success modal when the submission succeeds', (done) => {
      scope.feedbackForm = {$valid: true};
      spyOn(Ctrl._Feedback, 'submit').and.callFake( () => $q.resolve('OK'));
      spyOn(Ctrl._Modal, 'open');
      Ctrl.send();
      Promise.resolve().then(() => {
        scope.$digest();
        expect(Ctrl._Modal.open).toHaveBeenCalled();
        expect(Ctrl.spin).toEqual(false);
        done();
      });
    });

    it('should open the failure modal when the submission fails', (done) => {
      scope.feedbackForm = {$valid: true};
      spyOn(Ctrl._Feedback, 'submit').and.callFake( () => $q.reject({statusText: 'Error', data: 'boom'}));
      spyOn(Ctrl._Modal, 'open');
      spyOn(Ctrl, '_$exceptionHandler');
      Ctrl.send();
      settle().then(() => {
        scope.$digest();
        expect(Ctrl._Modal.open).toHaveBeenCalled();
        expect(Ctrl.spin).toEqual(false);
        done();
      });
    });

  });

});
