// Karma configuration
// Ported from hgnc-website-container (hgnc-dev) karma.conf.js.
// NB: the files glob is intentionally scoped to the captcha form
// specs: the remaining VGNC specs predate this runner and reference
// stale module names (e.g. 'hgnc.components' instead of
// 'vgnc.components'). Broaden the glob as those specs are repaired.

module.exports = function(config) {
  config.set({

    // base path that will be used to resolve all patterns (eg. files, exclude)
    basePath: '',


    // frameworks to use
    // available frameworks: https://npmjs.com/browse/keyword/karma-adapter
    frameworks: ['browserify', 'jasmine'],


    // list of files / patterns to load in the browser
    files: [
      'node_modules/jquery/dist/jquery.js',
      'app/js/angularjs/feedback/feedback.spec.js',
      'app/js/angularjs/request-symbol/request-symbol.spec.js'
    ],

    // list of files to exclude
    exclude: [],

    // preprocess matching files before serving them to the browser
    // available preprocessors: https://npmjs.com/browse/keyword/karma-preprocessor
    preprocessors: {
      'app/js/angularjs/**/*.spec.js': ['browserify']
    },

    browserify: {
        debug: true,
        transform: [['babelify', {presets: ["@babel/preset-env"] }]]
    },


    // test results reporter to use
    // possible values: 'dots', 'progress'
    // available reporters: https://npmjs.com/browse/keyword/karma-reporter
    reporters: ['spec'],


    // web server port
    port: 9876,


    // enable / disable colors in the output
    colors: true,


    // level of logging
    // possible values: config.LOG_DISABLE || config.LOG_ERROR || config.LOG_WARN || config.LOG_INFO || config.LOG_DEBUG
    logLevel: config.LOG_INFO,

    // Settings for dev
    // ================
    // start these browsers
    // available browser launchers: https://npmjs.com/browse/keyword=karma-launcher
    browsers: ['Firefox'],

/*
    // enable / disable watching files and executing tests whenever any file changes
    autoWatch: true,
    // Continuous Integration mode
    // if true, Karma captures browsers, runs the tests and exits
    singleRun: false,
*/
    // Settings for gulp testing
    // =========================
    // enable / disable watching files and executing tests whenever any file changes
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
