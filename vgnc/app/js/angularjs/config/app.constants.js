const AppConstants = {
  // Public reCAPTCHA Enterprise site key (score-based). This value is
  // safe to expose in the browser; the matching verification happens
  // server side via VGNC_RECAPTCHA_* environment variables.
  // TODO: replace with the real VGNC Enterprise site key once it is
  // created on GCP (see sample.env at the stack root).
  siteKey: 'REPLACE_WITH_VGNC_RECAPTCHA_ENTERPRISE_SITE_KEY'
};

export default AppConstants;
