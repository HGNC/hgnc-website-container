// Reference lookups against EBI's live Europe PMC REST endpoint
// (https://www.ebi.ac.uk/europepmc/webservices/rest — the getReference
// `search` query). Naming is historical: the class is EuropePMC while the
// file/module/service register as pubmedalizer / hgnc.pubmedalizer; it is
// consumed by the genegroup and symbol-report apps.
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

    let deliberatelyCancelled = false;
    const requestConfig = {};
    if(canceller){
      requestConfig.timeout = canceller;
      canceller.then(() => { deliberatelyCancelled = true; });
    }

    return this._$http.get(url, requestConfig)
                .then((response) => {
                  const data = [];
                  if(response.data.errCode){
                    return this._$q.reject(response.data.errCode + ': '+ response.data.errMsg);
                  } else {
                    for(let i = 0; i < response.data.resultList.result.length; i++){
                      const rawRef = response.data.resultList.result[i];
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
                })
                .catch((error) => {
                  if(!deliberatelyCancelled){
                    this._$exceptionHandler(error);
                  }
                  return this._$q.reject(error);
                });
  }
}