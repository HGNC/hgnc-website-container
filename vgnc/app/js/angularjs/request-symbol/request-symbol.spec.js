import angular from 'angular';
import 'angular-mocks';
import './../components/index.js';

import './index.js';

//RequestSymbol service
describe('RequestSymbol service', () => {
  let Service, httpBackend;
  beforeEach(angular.mock.module('vgnc.requestSymbol'));

  beforeEach(angular.mock.inject((RequestSymbol, $httpBackend) => {
    Service = RequestSymbol;
    httpBackend = $httpBackend;
  }));

  it('should exist', () => expect(Service).toBeDefined());

  describe('.submit()', () => {
    it('should exist', () => expect(Service.submit).toBeDefined());

    it('should POST', () => {
      const data = 'OK';
      const params = {
        symbol: 'ABC1',
        'g-recaptcha-response': 'Bonza'
      };
      httpBackend.whenPOST('https://submit-form.com/49TuwZgMi').respond(data);
      Service.submit(params).then((data) => {
        expect(data).toEqual('OK');
      }).catch((error) => {
        console.error(error);
        fail(error);
      });
      httpBackend.flush();
    });
  });

  describe('.species()', () => {
    it('should POST to the species list cgi', () => {
      httpBackend.expectPOST('/cgi-bin/species-list')
        .respond(['Chimpanzee', 'Dog']);
      Service.species().then((response) => {
        expect(response.data).toEqual(['Chimpanzee', 'Dog']);
      });
      httpBackend.flush();
    });
  });
});

//RequestSymbol CTRL
describe('RequestSymbol controller', () => {
  let $controller, Ctrl, scope, $q, httpBackend;

  const grecaptchaMock = {
    enterprise: {
      ready: (fn) => fn(),
      execute: () => Promise.resolve('enterprise-token')
    }
  };

  beforeEach(angular.mock.module('vgnc.components'));
  beforeEach(angular.mock.module('vgnc.requestSymbol'));

  beforeEach(angular.mock.inject((_$rootScope_, _$controller_, _$q_, $httpBackend) => {
    $controller = _$controller_;
    $q = _$q_;
    httpBackend = $httpBackend;
    // tolerate any stray species-list fetch from the controller
    // lifecycle; the setSpecies() spec registers its own expectPOST
    httpBackend.whenPOST('/cgi-bin/species-list').respond([]);
    scope = _$rootScope_.$new();
    window.grecaptcha = grecaptchaMock;
    spyOn(grecaptchaMock.enterprise, 'execute').and.callThrough();
  }));

  beforeEach(function() {
    Ctrl = $controller('vgncRequestSymbolCtrl', { $scope: scope });
  });

  it('should exist', () => expect(Ctrl).toBeDefined());
  it('should have a request symbol service', () => expect(Ctrl._RequestSymbol).toBeDefined());
  it('should have a modal service', () => expect(Ctrl._Modal).toBeDefined());

  it('should have the correct defaults set', () => {
    expect(Ctrl.groupName).toEqual('');
    expect(Ctrl.firstName).toEqual('');
    expect(Ctrl.email).toEqual('');
    expect(Ctrl.affiliation).toEqual('');
    expect(Ctrl.pubStatus).toEqual('unpublished');
    expect(Ctrl.pubInfo).toEqual('');
    expect(Ctrl.symbol).toEqual('');
    expect(Ctrl.geneName).toEqual('');
    expect(Ctrl.species).toEqual('Chimpanzee');
    expect(Ctrl.chrm).toEqual('');
    expect(Ctrl.alias).toEqual('');
    expect(Ctrl.extGeneID).toEqual('');
    expect(Ctrl.seqAccID).toEqual('');
    expect(Ctrl.dnaSeq).toEqual('');
    expect(Ctrl.protSeq).toEqual('');
    expect(Ctrl.comments).toEqual('');
    expect(Ctrl.consent).toEqual(false);
    expect(Ctrl.spin).toEqual(false);
  });

  describe('$onInit()', () => {
    it('should fetch the species list exactly once', () => {
      httpBackend.expectPOST('/cgi-bin/species-list')
        .respond(['Chimpanzee', 'Dog', 'Cat']);
      Ctrl.$onInit();
      expect(Ctrl.speciesList).toBeUndefined();
      httpBackend.flush();
      expect(Ctrl.speciesList).toEqual(['Chimpanzee', 'Dog', 'Cat']);
    });
  });

  describe('resetForm()', () => {
    it('should exist', () => expect(Ctrl.resetForm).toBeDefined());

    it('should reset', () => {
      spyOn(scope, '$broadcast').and.callThrough();
      Ctrl.groupName = 'x';
      Ctrl.email = 'x';
      Ctrl.symbol = 'x';
      Ctrl.species = 'Dog';
      Ctrl.resetForm();
      expect(scope.$broadcast).toHaveBeenCalled();
      expect(Ctrl.groupName).toEqual('');
      expect(Ctrl.firstName).toEqual('');
      expect(Ctrl.email).toEqual('');
      expect(Ctrl.affiliation).toEqual('');
      expect(Ctrl.pubStatus).toEqual('unpublished');
      expect(Ctrl.symbol).toEqual('');
      expect(Ctrl.species).toEqual('Chimpanzee');
      expect(Ctrl.comments).toEqual('');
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
      scope.requestForm = {$valid: true};
      spyOn(scope, '$broadcast').and.callThrough();
      spyOn(Ctrl._RequestSymbol, 'submit').and.callFake( () => $q.resolve('OK'));
      Ctrl.send();
      settle().then(() => {
        expect(grecaptchaMock.enterprise.execute).toHaveBeenCalledWith(
          jasmine.any(String), {action: 'request_symbol'});
        expect(Ctrl._RequestSymbol.submit).toHaveBeenCalled();
        const params = Ctrl._RequestSymbol.submit.calls.mostRecent().args[0];
        expect(params['g-recaptcha-response']).toEqual('enterprise-token');
        expect(params.species).toEqual('Chimpanzee');
        expect(params._subject).toEqual('VGNC Gene Symbol Request');
        done();
      });
    });

    it('should show a failure modal when grecaptcha is unavailable', () => {
      delete window.grecaptcha;
      scope.requestForm = {$valid: true};
      spyOn(Ctrl._RequestSymbol, 'submit');
      spyOn(Ctrl._Modal, 'open');
      Ctrl.send();
      expect(Ctrl._RequestSymbol.submit).not.toHaveBeenCalled();
      expect(Ctrl._Modal.open).toHaveBeenCalled();
      expect(Ctrl.spin).toEqual(false);
    });

    it('should not execute recaptcha when the form is invalid', () => {
      scope.requestForm = {$valid: false};
      spyOn(Ctrl, '_$exceptionHandler');
      Ctrl.send();
      expect(grecaptchaMock.enterprise.execute).not.toHaveBeenCalled();
      expect(Ctrl._$exceptionHandler).toHaveBeenCalled();
    });

    it('should show a failure modal when recaptcha cannot be executed', (done) => {
      grecaptchaMock.enterprise.execute.and.returnValue(Promise.reject(new Error('no script')));
      scope.requestForm = {$valid: true};
      spyOn(Ctrl._RequestSymbol, 'submit');
      spyOn(Ctrl._Modal, 'open');
      spyOn(Ctrl, '_$exceptionHandler');
      Ctrl.send();
      expect(Ctrl.spin).toEqual(true);
      settle().then(() => {
        expect(Ctrl._RequestSymbol.submit).not.toHaveBeenCalled();
        expect(Ctrl._Modal.open).toHaveBeenCalled();
        expect(Ctrl.spin).toEqual(false);
        done();
      });
    });

    it('should open the success modal when the submission succeeds', (done) => {
      scope.requestForm = {$valid: true};
      spyOn(Ctrl._RequestSymbol, 'submit').and.callFake( () => $q.resolve('OK'));
      spyOn(Ctrl._Modal, 'open');
      Ctrl.send();
      settle().then(() => {
        scope.$digest();
        expect(Ctrl._Modal.open).toHaveBeenCalled();
        expect(Ctrl.spin).toEqual(false);
        done();
      });
    });

    it('should open the failure modal when the submission fails', (done) => {
      scope.requestForm = {$valid: true};
      spyOn(Ctrl._RequestSymbol, 'submit').and.callFake( () => $q.reject({statusText: 'Error', data: 'boom'}));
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
