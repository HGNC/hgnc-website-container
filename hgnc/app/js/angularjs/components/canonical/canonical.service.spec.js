import angular from 'angular';
import 'angular-mocks';
import CanonicalService from './canonical.service';
import '../index.js';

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
