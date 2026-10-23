// Sole DOM owner of the head canonical <link> (C6 of record): set()
// replaces, clear() removes — per F2/F3, the policy/run layer's sole
// touchpoint on those tags.
const headCanonicalLinks = () => document.head.querySelectorAll('link[rel="canonical"]');

export default class Canonical {
  constructor() {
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
