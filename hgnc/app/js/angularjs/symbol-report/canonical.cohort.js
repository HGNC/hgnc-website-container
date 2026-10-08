// The R6 build-time canary cohort for the symbol-report canonical gate.
// User-approved 2026-10-01 (PRD's canary population — a product decision):
// the 12 genes that may carry a canonical link during the observation
// window. Every other gene is suppressed (the policy returns null and the
// caller clears). Changing the cohort = code change + rebuild, by design —
// there is no runtime config. The ids are stored verbatim in the exact
// 'HGNC:<N>' byte-form the CGI emits in response.data.hgnc_id.
export default new Set([
  'HGNC:11998', // TP53
  'HGNC:1100',  // BRCA1
  'HGNC:1101',  // BRCA2
  'HGNC:3236',  // EGFR
  'HGNC:6407',  // KRAS
  'HGNC:7553',  // MYC
  'HGNC:613',   // APOE
  'HGNC:1884',  // CFTR
  'HGNC:1097',  // BRAF
  'HGNC:8975',  // PIK3CA
  'HGNC:13557', // ACE2
  'HGNC:11179'  // SOD1
]);
