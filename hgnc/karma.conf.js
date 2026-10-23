// Scope: the FULL suite, with pre-existing baseline failures of record;
// the scoped green run is karma-canonical.conf.js (superproject README gates section).

// Karma configuration
// Generated on Tue Feb 07 2017 10:57:08 GMT+0000 (UTC)

module.exports = function(config) {
  config.set({

    // base path that will be used to resolve all patterns (eg. files, exclude)
    basePath: '',


    // frameworks to use
    // available frameworks: https://npmjs.org/browse/keyword/karma-adapter
    frameworks: ['browserify', 'jasmine'],


    // list of files / patterns to load in the browser
    files: [
      //{pattern: 'app/img/**/*.gif', watched: false, included: false, served: true},
      {pattern: 'app/img/**/*.jpg', watched: false, included: false, served: true},
      {pattern: 'app/img/**/*.svg', watched: false, included: false, served: true},
      {pattern: 'app/img/**/*.png', watched: false, included: false, served: true},
      'node_modules/jquery/dist/jquery.js',
      'app/js/**/*.spec.js'
    ],

    proxies: {
      '/img/': '/base/img/'
    },
    // list of files to exclude
    exclude: [],

    

    // preprocess matching files before serving them to the browser
    // available preprocessors: https://npmjs.org/browse/keyword/karma-preprocessor
    preprocessors: {
      'app/js/**/*.spec.js': ['browserify']
    },

    browserify: {
        debug: true,
        transform: [['babelify', {presets: ["@babel/preset-env"] }]]
    },


    // test results reporter to use
    // possible values: 'dots', 'progress'
    // available reporters: https://npmjs.org/browse/keyword/karma-reporter
    reporters: ['spec'],


    // web server port
    port: 9876,


    // enable / disable colors in the output (reporters and logs)
    colors: true,


    // level of logging
    // possible values: config.LOG_DISABLE || config.LOG_ERROR || config.LOG_WARN || config.LOG_INFO || config.LOG_DEBUG
    logLevel: config.LOG_INFO,


    

    // Settings for dev
    // ================
    // start these browsers
    // available browser launchers: https://npmjs.org/browse/keyword/karma-launcher
    browsers: ['Firefox'],

/*
    // enable / disable watching file and executing tests whenever any file changes
    autoWatch: true,
    // Continuous Integration mode
    // if true, Karma captures browsers, runs the tests and exits
    singleRun: false,
*/
    // Settings for gulp testing
    // =========================
    // enable / disable watching file and executing tests whenever any file changes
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
