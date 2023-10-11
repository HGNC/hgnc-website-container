import angular from 'angular';
import 'angular-mocks';
import './index.js';

describe('to-trusted-html filter', () => {
  let toTrustedHTML;
  beforeEach(angular.mock.module('hgnc.filters'));
  beforeEach(angular.mock.inject((_toTrustedHTMLFilter_) => {
    toTrustedHTML = _toTrustedHTMLFilter_;
  }));
  it('should make the HTML trusted', () => {
    expect(toTrustedHTML('<p>Hello World</p>').$$unwrapTrustedValue()).toBe('<p>Hello World</p>');
  });
});