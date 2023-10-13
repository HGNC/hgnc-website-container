export default class ModalCtrl {
  constructor($uibModalInstance, args){
    'ngInject';

    for (let key of Object.keys(args)){
      this[key] = args[key];
    }

    this._$uibModalInstance = $uibModalInstance;

  }

  ok(){
    this._$uibModalInstance.close();
  }

  cancel(){
    this._$uibModalInstance.dismiss();
  }
}