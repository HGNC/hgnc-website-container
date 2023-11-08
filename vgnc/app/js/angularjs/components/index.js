import angular from 'angular';
import 'angular-ui-bootstrap';
import 'angular-spinner';

const requires = ['ui.bootstrap', 'angularSpinner'];
let compMod = angular.module('vgnc.components', requires);

import SearchBar from './search-bar/search-bar.component';
compMod.component('searchBar', SearchBar);

import Footer from './footer/footer.component';
compMod.component('hgncFooter', Footer);

import ARecogSelf from './anchors/a-recog-self.component';
compMod.component('aRecogSelf', ARecogSelf);

import ExternalToTab from './anchors/a-external-to-tab.directive';
compMod.directive('externalToTab', ExternalToTab);

import NgAnchor from './anchors/ng-anchor-link.directive';
compMod.directive('ngAnchor', NgAnchor);

import VStore from './variable-store.directive';
compMod.directive('vstore', VStore);

import ModalCtrl from './modal/modal.controller';
compMod.controller('ModalCtrl', ModalCtrl);

import Modal from './modal/modal.service';
compMod.service('Modal', Modal);

import HelpModalCtrl from './help-modal/help-modal.controller';
compMod.controller('HelpModalCtrl', HelpModalCtrl);

import HelpModal from './help-modal/help-modal.service';
compMod.service('HelpModal', HelpModal);

import GetDBLastUpdated from './db-last-updated/db-last-updated.service';
compMod.service('GetDBLastUpdated', GetDBLastUpdated);

import DBLastUpdated from './db-last-updated/db-last-updated.component';
compMod.component('dbLastUpdated', DBLastUpdated);

import GetHosts from "./nav/nav.service";
compMod.service("GetHosts", GetHosts);

import Nav from "./nav/nav.component";
compMod.component("vgncNav", Nav);

export default compMod;