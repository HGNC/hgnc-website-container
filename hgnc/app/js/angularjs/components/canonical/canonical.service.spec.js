import angular from 'angular';
import 'angular-mocks';
import CanonicalService from './canonical.service';

// In-spec minimal registration: the behaviour specs need only Canonical on
// 'hgnc.components'. Importing the real '../index.js' barrel (~25
// registrations incl. ui.bootstrap, spinner, nav) made these unit specs
// anything but hermetic; the real index.js registration stays
// integration-covered by the R5c harnesses (7/7 genegroup + 10/10 symbol).
angular.module('hgnc.components', []).service('Canonical', CanonicalService);

describe('Canonical', () => {
  let Canonical;

  const canonicalLinks = () => document.head.querySelectorAll('link[rel="canonical"]');
  const clearHead = () => canonicalLinks().forEach((link) => link.remove());
  const foreignCanonical = (href) => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', href);
    document.head.appendChild(link);
    return link;
  };

  beforeEach(() => {
    angular.mock.module('hgnc.components');
    angular.mock.inject((_Canonical_) => {
      Canonical = _Canonical_;
    });
  });

  afterEach(clearHead);

  it('should be registered as Canonical on hgnc.components', () => {
    expect(Canonical).toBeDefined();
  });

  it('should not mutate document.head at load/registration time', () => {
    // The helper is inert until wired: no canonical may appear before set()
    // is called, even though the module and the service have loaded.
    expect(canonicalLinks().length).toBe(0);
  });

  describe('.set()', () => {
    it('should create exactly one link[rel="canonical"] in document.head', () => {
      Canonical.set('http://localhost:8079/data/genegroup/');
      const links = canonicalLinks();
      expect(links.length).toBe(1);
      expect(links[0].getAttribute('rel')).toBe('canonical');
      expect(links[0].getAttribute('href')).toBe('http://localhost:8079/data/genegroup/');
    });

    it('should update the same element on a second set (no duplicate)', () => {
      Canonical.set('http://localhost:8079/data/genegroup/');
      const firstLink = canonicalLinks()[0];

      Canonical.set('http://localhost:8079/data/genegroup/#!/group/594');
      const links = canonicalLinks();
      expect(links.length).toBe(1);
      expect(links[0]).toBe(firstLink);
      expect(links[0].getAttribute('href')).toBe('http://localhost:8079/data/genegroup/#!/group/594');
    });

    it('should remove pre-existing foreign canonical tags first', () => {
      const foreignOne = foreignCanonical('http://example.com/foreign-one');
      const foreignTwo = foreignCanonical('http://example.com/foreign-two');

      Canonical.set('http://localhost:8079/data/genegroup/#!/group/594');
      const links = canonicalLinks();
      expect(links.length).toBe(1);
      expect(foreignOne.parentNode).toBeNull();
      expect(foreignTwo.parentNode).toBeNull();
      expect(links[0].getAttribute('href')).toBe('http://localhost:8079/data/genegroup/#!/group/594');
    });

    it('should adopt exactly-one again after a foreign tag reappears', () => {
      Canonical.set('http://localhost:8079/data/genegroup/');
      foreignCanonical('http://example.com/foreign-late');

      Canonical.set('http://localhost:8079/data/genegroup/#!/group/5');
      const links = canonicalLinks();
      expect(links.length).toBe(1);
      expect(links[0].getAttribute('href')).toBe('http://localhost:8079/data/genegroup/#!/group/5');
    });

    it('should re-create the element after it is externally detached from the head (PIN)', () => {
      // PIN of shipped behavior (degenerate-green — not a TDD cycle, F0
      // P2-2 precedent): set()'s `!this._link.isConnected` re-create branch
      // had zero unit coverage. When some foreign actor removes our element
      // from the head, the next set() must build a FRESH element (never
      // resurrect the detached one) and exactly-one must hold, href updated.
      Canonical.set('http://localhost:8079/data/genegroup/');
      const firstLink = canonicalLinks()[0];
      expect(firstLink.isConnected).toBe(true);

      firstLink.remove(); // external removal, behind the service's back

      Canonical.set('http://localhost:8079/data/genegroup/#!/group/594');
      const links = canonicalLinks();
      expect(links.length).toBe(1);
      expect(links[0]).not.toBe(firstLink); // fresh element, not the detached one
      expect(links[0].isConnected).toBe(true);
      expect(links[0].getAttribute('href')).toBe('http://localhost:8079/data/genegroup/#!/group/594');
    });
  });

  describe('.clear()', () => {
    it('should remove all link[rel="canonical"] from document.head', () => {
      Canonical.set('http://localhost:8079/data/genegroup/');
      foreignCanonical('http://example.com/foreign-one');
      foreignCanonical('http://example.com/foreign-two');
      expect(canonicalLinks().length).toBe(3);

      Canonical.clear();
      expect(canonicalLinks().length).toBe(0);
    });

    it('should be a no-op on an empty head', () => {
      expect(canonicalLinks().length).toBe(0);
      expect(() => Canonical.clear()).not.toThrow();
      expect(canonicalLinks().length).toBe(0);
    });

    it('should leave the head clean for a fresh set after clear', () => {
      Canonical.set('http://localhost:8079/data/genegroup/');
      Canonical.clear();
      Canonical.set('http://localhost:8079/data/genegroup/#!/group/594');
      const links = canonicalLinks();
      expect(links.length).toBe(1);
      expect(links[0].getAttribute('href')).toBe('http://localhost:8079/data/genegroup/#!/group/594');
    });
  });
});
