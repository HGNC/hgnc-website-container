function config($stateProvider, $urlRouterProvider){
    'ngInject';
    
    const indexState = {
        name: 'index',
        url: '/',
        component: 'searchAll'
    };

    const allState = {
        name: 'all',
        url: '/all',
        component: 'searchAll'
    };

    const geneState = {
        name: 'gene',
        url: '/genes',
        component: 'searchGene'
    };

    const groupState = {
        name: 'group',
        url: '/groups',
        component: 'searchGroup'
    };

    const siteState = {
        name: 'site',
        url: '/site',
        component: 'searchSite'
    };
    
    $stateProvider
        .state('all',    allState)
        .state('index',  indexState)
        .state('gene',   geneState)
        .state('group', groupState)
        .state('site',   siteState);
    $urlRouterProvider.otherwise('/');
}

export default config;