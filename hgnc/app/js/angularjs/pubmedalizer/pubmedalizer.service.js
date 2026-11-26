// Reference lookups against EBI's live Europe PMC REST endpoint
// (https://www.ebi.ac.uk/europepmc/webservices/rest — the getReference
// `search` query). Naming is historical: the class is EuropePMC while the
// file/module/service register as pubmedalizer / hgnc.pubmedalizer; it is
// consumed by the genegroup and symbol-report apps.
//
// Spec E1: successful responses are cached in sessionStorage (24h TTL)
// keyed on the normalized (sorted, trimmed) PMID list, so repeat views
// and back-navigation skip the external call entirely. The cache stores
// the RAW Europe PMC result list; hydration re-runs this mapping
// (including $sanitize), so stored content is never trusted on read.
const CACHE_PREFIX = 'hgnc:epmc:';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
export default class EuropePMC {
  constructor($q, $http, $exceptionHandler, $sce, $sanitize){
    'ngInject';

    this._$q = $q;
    this._$http = $http;
    this._$exceptionHandler = $exceptionHandler;
    this._$sce = $sce;
    this._$sanitize = $sanitize;
  }

  decodeHtmlEntities(text) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  // Normalized cache key: split → trim → drop empties → sort → join, so
  // whitespace/order permutations of the same PMID set share one entry.
  _cacheKey(pmids){
    return CACHE_PREFIX + pmids.split(/\s*,\s*/)
      .map((pmid) => pmid.trim())
      .filter((pmid) => pmid)
      .sort()
      .join(',');
  }

  // Best-effort cache read: a corrupt entry or unavailable storage is a
  // miss, never a failure.
  _cacheGet(key){
    try {
      const raw = sessionStorage.getItem(key);
      if(!raw){ return null; }
      const entry = JSON.parse(raw);
      if(typeof entry.ts !== 'number' ||
         !Array.isArray(entry.result) ||
         !entry.result.every((ref) => ref && typeof ref === 'object')){
        return null;
      }
      if(Date.now() - entry.ts >= CACHE_TTL_MS){ return null; }
      return entry.result;
    } catch(e) {
      return null;
    }
  }

  // Best-effort cache write: quota/privacy-mode failures are swallowed.
  _cacheSet(key, result){
    try {
      sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), result: result }));
    } catch(e) { /* cache is optional */ }
  }

  // Spec E1: getReference(pmids, canceller) — an optional caller-provided
  // promise, wired into $http's `timeout` config, whose resolution aborts
  // the in-flight request. A deliberate abort is expected behaviour, not an
  // error, so it is never reported to $exceptionHandler.
  getReference(pmids, canceller){
    const re = /\s*,\s*/;
    const query = pmids.split(re)
                     .map((pmid) => `ext_id:${pmid}`)
                     .join(' OR ');
    const url = [
      'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=',
      query,
      '&resulttype=core&format=json'].join('');

    const cacheKey = this._cacheKey(pmids);
    const cached = this._cacheGet(cacheKey);
    if(cached !== null){
      return this._$q.when(this._mapResults(cached));
    }

    let deliberatelyCancelled = false;
    const requestConfig = {};
    if(canceller){
      requestConfig.timeout = canceller;
      canceller.then(() => { deliberatelyCancelled = true; });
    }

    return this._$http.get(url, requestConfig)
                .then((response) => {
                  if(response.data.errCode){
                    return this._$q.reject(response.data.errCode + ': '+ response.data.errMsg);
                  }
                  // Map first, cache after: only a fully-processed
                  // response is written, and any malformed shape throws
                  // into the catch path exactly as before the cache.
                  const rawList = response.data.resultList.result;
                  const mapped = this._mapResults(rawList);
                  this._cacheSet(cacheKey, rawList);
                  return mapped;
                })
                .catch((error) => {
                  if(!deliberatelyCancelled){
                    this._$exceptionHandler(error);
                  }
                  return this._$q.reject(error);
                });
  }

  // Europe PMC raw result → reference list. Runs for both the live path
  // and cache hydration (spec E1), so sanitization always applies.
  _mapResults(rawList){
    const data = [];
    for(let i = 0; i < rawList.length; i++){
      const rawRef = rawList[i];
      const refObj = {
        pmid: 'PMID: '+rawRef.pmid,
        pmidInt: rawRef.pmid,
        // Backlog item 11 discharge (spec E1): Europe PMC
        // titles are third-party content — $sanitize before
        // the $sce trust, so hostile markup never renders.
        title: this._$sce.trustAsHtml(this._$sanitize(this.decodeHtmlEntities(rawRef.title))),
        authorString: 'Unknown',
        firstAuthor: 'Unknown',
        journal: 'Unknown'
      };
      if(rawRef.authorString){
        refObj.authorString = rawRef.authorString;
      }

      if(rawRef.journalInfo){
        let journal = rawRef.journalInfo.journal.isoabbreviation + ' ';
        if(rawRef.journalInfo.dateOfPublication){
          journal += rawRef.journalInfo.dateOfPublication;
          journal += ';';
        }
        if(rawRef.journalInfo.volume){
          journal += rawRef.journalInfo.volume;
        }
        if(rawRef.journalInfo.issue){
          journal += '('+rawRef.journalInfo.issue+')';
        }
        if(rawRef.pageInfo){
          journal += rawRef.pageInfo;
        }
        refObj.journal = journal;
      }

      if(rawRef.authorList){
        refObj.firstAuthor = rawRef.authorList.author[0].fullName;
        if(rawRef.authorList.author.length > 1){
          refObj.etal = 'et al.';
        }
      }

      if(rawRef.abstractText){
        refObj.abstractText = 'Abstract: '+rawRef.abstractText;
      }
      data.push(refObj);
    }
    return data;
  }
}