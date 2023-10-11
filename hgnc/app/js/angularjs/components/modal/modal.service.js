export default class Modal {
  constructor($uibModal) {
    'ngInject';

    this._$uibModal = $uibModal;
  }

  open(settings) {
    const templUrl = settings.templUrl || 'components/modal/default-modal.html';
    const size = settings.size || '';

    this.modalInstance = this._$uibModal.open({
      animation: false,
      templateUrl: templUrl,
      controller: 'ModalCtrl',
      controllerAs: 'modal',
      size: size,
      resolve: {
        args: settings
      }
    });
  }
}
