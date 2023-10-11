function appConfig($interpolateProvider, $locationProvider, $compileProvider) {
  "ngInject";

  // $compileProvider.preAssignBindingsEnabled(true);
  $interpolateProvider.startSymbol("{[{").endSymbol("}]}");
  $locationProvider.hashPrefix("!");
}

export default appConfig;
