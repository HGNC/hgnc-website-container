import angular from 'angular';

import 'ng-table';
import 'angular-spinner';

let specAdModule = angular.module('hgnc.specialistAdvisors', [
  'ngTable', 'angularSpinner'
]);

import SpecialistAdvisors from './specialist-advisors.service';
angular.module('hgnc.specialistAdvisors').service('SpecialistAdvisors', SpecialistAdvisors);

import SpecialistAdvisorsCtrl from './specialist-advisors.controller';
angular.module('hgnc.specialistAdvisors').controller('SpecialistAdvisorsCtrl', SpecialistAdvisorsCtrl);

export default specAdModule;