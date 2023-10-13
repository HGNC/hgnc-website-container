function ExternalToTab($timeout, $log) {
  "ngInject";

  return {
    restrict: "A",
    link: function (scope, element, attrs) {
      const external = function () {
        let href = attrs.href || attrs.ngHref;
        let isExternal = false;
        if (typeof href != "undefined" && href.substr(0, 4) === "http") {
          isExternal = true;
        }

        if (isExternal) {
          element.attr("target", "_blank");
          let classes = attrs.class || "";
          element.attr("class", "external " + classes);
        }
      };
      external();
      //$timeout(external);
    },
  };
}

export default ExternalToTab;
