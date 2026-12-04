// Scoped Karma configuration for the canonical-helper specs.
// Mirrors karma.conf.js (frameworks, Firefox, browserify + babelify)
// but narrows `files` to jquery + the canonical specs only, so the
// run is unaffected by the pre-existing failures in the wider suite.

module.exports = function(config) {
  config.set({

    // base path that will be used to resolve all patterns (eg. files, exclude)
    basePath: '',

    // frameworks to use
    // available frameworks: https://npmjs.org/browse/keyword/karma-adapter
    frameworks: ['browserify', 'jasmine'],

    // list of files / patterns to load in the browser
    files: [
      'node_modules/jquery/dist/jquery.js',
      'app/js/angularjs/components/canonical/*.spec.js',
      'app/js/angularjs/genegroup/canonical.policy.spec.js',
      'app/js/angularjs/genegroup/genegroup.service.spec.js',
      'app/js/angularjs/genegroup/noindex.policy.spec.js',
      'app/js/angularjs/genegroup/path-bridge.policy.spec.js',
      'app/js/angularjs/genegroup/report/report.component.spec.js',
      'app/js/angularjs/genegroup/title.policy.spec.js',
      'app/js/angularjs/genegroup/transition-error.policy.spec.js',
      'app/js/angularjs/symbol-report/canonical.policy.spec.js',
      'app/js/angularjs/symbol-report/path-bridge.policy.spec.js',
      'app/js/angularjs/symbol-report/transition-error.policy.spec.js',
      'app/js/angularjs/symbol-report/title.policy.spec.js',
      'app/js/angularjs/symbol-report/noindex.policy.spec.js'
    ],

    // list of files to exclude
    exclude: [],

    // preprocess matching files before serving them to the browser
    preprocessors: {
      'app/js/angularjs/components/canonical/*.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/canonical.policy.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/genegroup.service.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/noindex.policy.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/path-bridge.policy.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/report/report.component.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/title.policy.spec.js': ['browserify'],
      'app/js/angularjs/genegroup/transition-error.policy.spec.js': ['browserify'],
      'app/js/angularjs/symbol-report/canonical.policy.spec.js': ['browserify'],
      'app/js/angularjs/symbol-report/path-bridge.policy.spec.js': ['browserify'],
      'app/js/angularjs/symbol-report/transition-error.policy.spec.js': ['browserify'],
      'app/js/angularjs/symbol-report/title.policy.spec.js': ['browserify'],
      'app/js/angularjs/symbol-report/noindex.policy.spec.js': ['browserify']
    },

    browserify: {
      debug: true,
      transform: [['babelify', {presets: ["@babel/preset-env"] }]]
    },

    // test results reporter to use
    reporters: ['spec'],

    // web server port
    port: 9876,

    // enable / disable colors in the output
    colors: true,

    // level of logging
    logLevel: config.LOG_INFO,

    // start these browsers
    browsers: ['Firefox'],

    // Settings for gulp testing
    // =========================
    autoWatch: false,
    // Continuous Integration mode
    // if true, Karma captures browsers, runs the tests and exits
    singleRun: true,
    browserNoActivityTimeout: 100000,
    // Concurrency level
    // how many browser should be started simultaneous
    concurrency: Infinity
  })
}
