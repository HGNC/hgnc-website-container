function vstore() {
  'ngInject';

  return {
    restrict: 'A',
    link: function postLink(scope, element, attrs) {
      const splits = attrs.vstore.split('=');
      scope.$watch(splits[1], function (val) {
        scope.$eval(attrs.vstore);
      });
    }
  };
}

export default vstore;