import SymbolReport from './symbol-report.service';

function srConfig($stateProvider, $urlRouterProvider){
  'ngInject';

  const indexState = {
    name: 'root',
    url: '/',
    component: 'srIndex'
  };

  const iReportState = {
    name: 'report',
    url: '/hgnc_id/:hgncId',
    component: 'sReport',
    resolve: {
      response: ['$transition$', 'SymbolReport', ($transition$, SymbolReport) => SymbolReport.getReport($transition$.params().hgncId)]
    }
  };

  const sReportState = {
    name: 'report',
    url: '/symbol/:symbol',
    component: 'sReport',
    resolve: {
      response: ['$transition$', 'SymbolReport', ($transition$, SymbolReport) => SymbolReport.getReport($transition$.params().symbol)]
    }
  };

  const errorState = {
    name: 'error',
    url: '/error/:error',
    component: 'srError',
    params: {
        error: null
    }
  };
  $stateProvider
  .state('root', indexState)
  .state('iReport', iReportState)
  .state('sReport', sReportState)
  .state('error', errorState);
  $urlRouterProvider.otherwise('/');
}

export default srConfig;
