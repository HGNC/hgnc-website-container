function AutoFillSync($timeout) {
  "ngInject";
  const textFix = (elem, ngModel) => {
    var origVal = elem.val();
    $timeout(function() {
      var newVal = elem.val();
      if (ngModel.$pristine && origVal !== newVal) {
        ngModel.$setViewValue(newVal);
      }
    }, 500);
  };

  const checkboxFix = (elem, ngModel) => {
    $timeout(function() {
      if (ngModel.$pristine && elem.is(":checked")) {
        ngModel.$setViewValue(true);
      } else if (ngModel.$pristine && elem.is(":not(:checked)")) {
        ngModel.$setViewValue(undefined);
      }
    }, 500);
  };

  const selectFix = elem => {
    $timeout(function() {
      elem.trigger("change");
    }, 500);
  };

  return {
    require: "ngModel",
    restrict: "A",
    scope: {
      ngTrueValue: "&ngTrueValue",
      ngFalseValue: "&ngFalseValue"
    },
    link: function(scope, elem, attrs, ngModel) {
      if (
        elem[0].tagName === "TEXTAREA" ||
        (elem[0].tagName === "INPUT" &&
          (elem.attr("type") === "number" ||
            elem.attr("type") === "text" ||
            elem.attr("type") === "password" ||
            elem.attr("type") === "color" ||
            elem.attr("type") === "email" ||
            elem.attr("type") === "file" ||
            elem.attr("type") === "range" ||
            elem.attr("type") === "search" ||
            elem.attr("type") === "tel" ||
            elem.attr("type") === "url"))
      ) {
        textFix(elem, ngModel);
      } else if (
        elem[0].tagName === "INPUT" &&
        elem.attr("type") === "checkbox"
      ) {
        checkboxFix(elem, ngModel);
      } else if (elem[0].tagName === "SELECT") {
        selectFix(elem);
      } else {
        throw "element is not supported for autofill fix";
      }
    }
  };
}

export default AutoFillSync;
