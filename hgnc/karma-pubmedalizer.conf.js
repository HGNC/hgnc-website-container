// Scoped Karma configuration for the pubmedalizer specs.
// Mirrors karma.conf.js (frameworks, Firefox, browserify + babelify)
// but narrows `files` to the pubmedalizer spec only, so the run is
// unaffected by the pre-existing failures in the wider suite —
// the RED-GREEN vehicle for spec E1 (references progressive
// fallback + client cache).

module.exports = function(config) {
  config.set({

    // base path that will be used to resolve all patterns (eg. files, exclude)
    basePath: '',

    // frameworks to use
    frameworks: ['browserify', 'jasmine'],

    // list of files / patterns to load in the browser
    files: [
      'node_modules/jquery/dist/jquery.js',
      'app/js/angularjs/pubmedalizer/pubmedalizer.spec.js'
    ],

    // list of files / patterns to exclude
    exclude: [],

    // preprocess matching files before serving them to the browser
    preprocessors: {
      'app/js/angularjs/pubmedalizer/pubmedalizer.spec.js': ['browserify']
    },

    browserify: {
      debug: true,
      transform: [['babelify', { presets: ["@babel/preset-env"] }]]
    },

    // test results reporter to use
    reporters: ['spec'],

    // web server port (9878: off karma.conf.js's 9876 so scoped runs
    // never collide with a concurrently-running full-suite run)
    port: 9878,

    // enable / disable colors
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
    concurrency: Infinity
  });
};
