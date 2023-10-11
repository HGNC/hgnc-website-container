import "jquery";
import "bootstrap";
import angular from "angular";
import appConfig from "./config/app.config";
import "./config/app.templates";
import "./components";
import "./custom-downloads";
import "./../main";

require("./../../css/custom-downloads-bf.css");

const requires = ["templates", "hgnc.components", "hgnc.customDownloads"];

window.app = angular.module("hgnc", requires);

angular.module("hgnc").config(appConfig);

angular.bootstrap(document, ["hgnc"], {
  strictDi: true
});
