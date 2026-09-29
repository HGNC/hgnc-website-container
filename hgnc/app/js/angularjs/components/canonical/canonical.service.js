const headCanonicalLinks = () => document.head.querySelectorAll('link[rel="canonical"]');

export default class Canonical {
  constructor() {
    'ngInject';

    this._link = null;
  }

  set(href) {
    // Remove every pre-existing canonical tag first so the exactly-one
    // invariant holds by construction (defensive against foreign tags
    // injected elsewhere). Our own element, when still attached, is kept
    // so repeated set() calls update the same node rather than churn it.
    headCanonicalLinks().forEach((link) => {
      if (link !== this._link) {
        link.remove();
      }
    });

    if (!this._link || !this._link.isConnected) {
      this._link = document.createElement('link');
      this._link.setAttribute('rel', 'canonical');
      document.head.appendChild(this._link);
    }
    this._link.setAttribute('href', href);
  }

  clear() {
    headCanonicalLinks().forEach((link) => link.remove());
    this._link = null;
  }
}
