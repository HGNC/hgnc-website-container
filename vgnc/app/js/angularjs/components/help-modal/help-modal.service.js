import jQuery from 'jquery';

class HelpModal {
  constructor($uibModal, $exceptionHandler, $http, $q, $sce) {
    'ngInject';

    this._$q = $q;
    this._$sce = $sce;
    this._$http = $http;
    this._$uibModal = $uibModal;
    this._$exceptionHandler = $exceptionHandler;
    this.modalInstance = {};
  }

  _getHelp(url) {
    const urlAry = url.split('#', 2);
    if(urlAry[1] && urlAry[1].match(/\./) ){
      urlAry[1] = urlAry[1].replace(/\./g,'_');
    }
    return this._$http({
      url: urlAry[0],
      method: 'GET',
      headers: {
        'Content-Type': 'text/html'
      }
    })
      .then(res => {
        console.log('GET HELP', urlAry, res.data);
        const div = jQuery(res.data).find(`div#${urlAry[1]}`);
        return div[0].outerHTML;
      })
      .catch(err => this._$q.reject(err));
  }

  _openModal(title, data) {
    this.modalInstance = this._$uibModal.open({
      animation: false,
      templateUrl: 'components/help-modal/help-modal.html',
      controller: 'HelpModalCtrl',
      controllerAs: 'helpModal',
      resolve: {
        args: {
          title: title,
          content: data
        }
      }
    });
  }

  open(settings) {
    const url = settings.event.currentTarget.href;

    return this._getHelp(url)
      .then(data => this._openModal(settings.title, data))
      .catch(error => {
        this._$exceptionHandler(error);
      });
  }
}

export default HelpModal;
