// Spec E1: enrichment deadline — after this long without a Europe PMC
// answer the component gives up entirely (request aborted, loading hint
// dropped, the fallback list stays, late answers are ignored). Derived
// from the measured Europe PMC latency distribution (common case 4–6s
// still enriches; the 8s+ tail gets the fallback).
const ENRICHMENT_DEADLINE_MS = 8000;

class PubmedalizerCtrl {
  constructor(EuropePMC, $q, $timeout){
    'ngInject';

    this._EuropePMC = EuropePMC;
    this._$q = $q;
    this._$timeout = $timeout;

    this.loading = true;

    this.$onChanges = (changesObj) => {
      this.loading = true;
      this.getReferences();
    };
  }

  getReferences(){
    if(!this.pubmedIds){
      this.loading = false;
      this.data = [];
      return;
    }

    // Progressive fallback (spec E1): the plain PMID list renders
    // immediately — the PMIDs are already in the page data, no network
    // needed — and the Europe PMC enrichment swaps in later, if/when it
    // arrives.
    this.showPlainPmids();

    // Supersede any in-flight enrichment for a previous binding: abort
    // its request and cancel its deadline so a late answer can never
    // land on the new list.
    if(this._abort){
      this._abort();
    }

    const seq = (this._seq = (this._seq || 0) + 1);
    const canceller = this._$q.defer();

    const deadline = this._$timeout(() => {
      // Give up entirely (spec E1): abort, drop the hint, and make the
      // deadline terminal for this sequence — a later answer is ignored.
      canceller.resolve();
      if(seq === this._seq){
        this._seq = seq + 1;
        this.loading = false;
      }
    }, ENRICHMENT_DEADLINE_MS);

    this._abort = () => {
      canceller.resolve();
      this._$timeout.cancel(deadline);
    };

    this._EuropePMC
      .getReference(this.pubmedIds, canceller.promise)
      .then((data) => {
        if(seq !== this._seq){ return; }
        this._$timeout.cancel(deadline);
        if(data && data.length > 0){
          this.data = data.map((ref) => Object.assign({showLess: true}, ref));
        }
        this.loading = false;
      })
      .catch((error) => {
        if(seq !== this._seq){ return; }
        this._$timeout.cancel(deadline);
        // The fallback list is already rendered (progressive contract) —
        // only the enrichment is lost.
        this.loading = false;
      });
  }

  $onDestroy(){
    // Cancel the deadline timer and abort any in-flight enrichment so
    // nothing fires on a destroyed scope.
    if(this._abort){
      this._abort();
    }
  }

  showPlainPmids(){
    this.data = this.pubmedIds.split(/\s*,\s*/)
                             .filter((pmid) => pmid)
                             .map((pmid) => ({
                               pmid: 'PMID: '+pmid,
                               pmidInt: pmid,
                               showLess: true,
                               fallback: true
                             }));
  }

  toggleView(refObj){
    refObj.showLess = ! refObj.showLess;
  }
}

const Pubmedalizer = {
   bindings: {
    pubmedIds: '<',
  },
  templateUrl: 'pubmedalizer/pubmedalizer.html',
  controller: PubmedalizerCtrl
};
export default Pubmedalizer;
