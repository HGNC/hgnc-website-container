//import $ from './jquery.cookiebar';
import jQuery from 'jquery';
import 'jquery-ui';
import './gdprconsent.min';



var GDPR_VERSION = '10-Mar-2021';
window.addEventListener("load", function(){
  jQuery('.title.toctoggle').click(function(e) {
    e.preventDefault();
    jQuery('.panel-body.toctoggle').toggle();
  });

  window.gdprconsent.initialise({
    container: document.getElementsByTagName("body"),   //Change this to the element you wish
    "GDPR_VERSION": GDPR_VERSION,
    "tcs": true,
    "cookie": {
      "domain": ".genenames.org",
      "path": "/",
      "expiryDays": 365,
    },
    "content": {
      "href": "https://www.ebi.ac.uk/data-protection/privacy-notice/hgnc",
      "tcsURL": "https://www.ebi.ac.uk/about/terms-of-use"
    },
    "palette": {
      "popup": {
        "background":"#F1F4F7",
        "text": "#41924b"
      },
      "button": {
        "background": "transparent",
        "border": "#41924b",
        "text": "#41924b"
      }
    },
    "type": "info",
    "position": "bottom"
  });
});

jQuery(document).ready(function(){
  jQuery('.dropdown-submenu a.menu-label').on("click", function(e){
    jQuery('.dropdown-submenu ul').hide();
    jQuery(this).next('ul').show();
    e.stopPropagation();
    e.preventDefault();
  });

  jQuery('.dropdown-toggle').on('click', function(e){
    jQuery('.dropdown-submenu ul').hide();
  });
});