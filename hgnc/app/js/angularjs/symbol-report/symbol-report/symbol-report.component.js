import SReportCtrl from './symbol-report.controller';

let SymbolReport = {
  templateUrl: 'symbol-report/symbol-report/symbol-report.html',
  controller: SReportCtrl,
  controllerAs: 'vm',
  bindings: {
    response: '<'
  }
};

export default SymbolReport;