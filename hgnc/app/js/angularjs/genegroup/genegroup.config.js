import Genegroup from './genegroup.service';

function ggConfig($stateProvider, $urlRouterProvider){
    'ngInject';
    
    const indexState = {
        name: 'root',
        url: '/',
        component: 'ggIndex',
        resolve: {
            response: ['Genegroup', (Genegroup) => Genegroup.getGroupIndex()]
        }
    };

    const reportState = {
        name: 'report',
        url: '/group/:groupId',
        component: 'ggReport',
        resolve: {
            response: ['$transition$', 'Genegroup', ($transition$, Genegroup) => Genegroup.getGroup($transition$.params().groupId)]
        }
    };

    const errorState = {
        name: 'error',
        url: '/error/:error',
        component: 'ggError',
        params: {
            error: null
        }
    };
    
    $stateProvider
        .state('root', indexState)
        .state('report', reportState)
        .state('error', errorState);
    $urlRouterProvider.otherwise('/');
}

export default ggConfig;