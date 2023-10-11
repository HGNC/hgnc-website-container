// I watch the ngAnchor attribute to automatically configure the HREF value to
// use natural URL-fragment behavior in AngularJS.
// --
// NOTE: We don't actually need the $anchorScroll() service; but, we need to
// inject it here in order to guarantee that it is instantiated and starts
// watching the $location for changes.

function NgAnchor($location, $anchorScroll, $log) {
  'ngInject';

  // Return the directive configuration object.
  return({
    restrict: 'A',
    link: function ( scope, element, attributes ) {
      
      attributes.$observe( 'ngAnchor', configureHref );
      
      scope.$on( '$locationChangeSuccess', configureHref );
      
      function configureHref() {
        let fragment = ( attributes.ngAnchor || '' );
        if(fragment === ''){
          attributes.$set( 'href', '' );
        } else if( fragment.charAt( 0 ) === '#' ) {
          fragment = fragment.slice( 1 );
          let routeValue = ( '#!' + $location.url().split( '#' ).shift() );
          routeValue = routeValue.match(/#!$/) ? (routeValue+'/') : routeValue;
          const fragmentValue = routeValue.match(/#!\//) ? ( '#' + fragment ) : ( '/#' + fragment );
          attributes.$set( 'href', ( routeValue + fragmentValue ) );
        } else {
          attributes.$set( 'href',  fragment);
        }
      }
    }
    
  });
}

export default NgAnchor;