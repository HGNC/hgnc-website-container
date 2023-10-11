export default class HelpModalCtrl {
  constructor($sce, $uibModalInstance, args){
    'ngInject';
    
    this.title   = args.title;
    this.content = $sce.trustAsHtml(args.content);
    this._$uibModalInstance = $uibModalInstance;
  }

  ok(){
    this._$uibModalInstance.close();
  }

  cancel(){
    this._$uibModalInstance.dismiss();
  }
}