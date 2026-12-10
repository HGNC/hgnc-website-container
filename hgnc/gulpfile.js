var gulp = require("gulp");
var clean = require("gulp-clean");
var notify = require("gulp-notify");
var source = require("vinyl-source-stream");
var buffer = require("vinyl-buffer");
var glob = require("glob");
var _ = require("lodash");
var browserify = require("browserify");
var browserifyCss = require("browserify-css");
var babelify = require("babelify");
var rename = require("gulp-rename");
var templateCache = require("gulp-angular-templatecache");
var uglify = require("gulp-uglify");
var pump = require("pump");
var colors = require("ansi-colors");
var log = require("fancy-log");
var child = require("child_process");
var path = require("path");
var fs = require("fs-extra");
const cleanCSS = require("gulp-clean-css");
var cachebust = require("gulp-cache-bust");
var exec = require("gulp-exec");
var shell = require("gulp-shell");
const sharp = require('gulp-sharp-responsive');
const svgo = require('gulp-svgo');
const strip = require("gulp-strip-comments");
const purgecss = require("gulp-purgecss");
const realFavicon = require ('@realfavicongenerator/gulp-real-favicon');

function CaughtError(msg) {
  Error.call(this);
  // By default, V8 limits the stack trace size to 10 frames.
  Error.stackTraceLimit = 0;
  // Customizing stack traces
  Error.prepareStackTrace = function (err, stack) {
    return colors.black.bgYellow.bold(msg);
  };
  Error.captureStackTrace(this, arguments.callee);
  this.message = msg;
  this.name = "CaughtError";
}

var paths = {
  styles: {
    app: "app/css/*.css",
    dev: "dev/css",
  },
  scripts: {
    app: "app/js",
    dev: "dev/js",
  },
  images: {
    app: "app/img",
    dev: "dev/img",
  },
};

CaughtError.prototype.__proto__ = Error.prototype;

// Where our files are located
var viewFiles = "app/js/angularjs/**/*.html";

var interceptErrors = function (error) {
  var args = Array.prototype.slice.call(arguments);
  // Send error to notification center with gulp-notify
  notify
    .onError({
      title: "Error",
      message: "<%= error.message %>",
    })
    .apply(this, args);

  // Keep gulp from hanging on this task
  this.emit("end");
};

gulp.task("jpgCompress", function (){
  return gulp
    .src(["app/img/**/*.{jpeg,jpg}"], { base: "app/img" })
    .on("error", interceptErrors)
    .pipe(
      sharp({
        formats: [{
          format: 'jpeg',
          jpegOptions: {
            quality: 80,
            progressive: true,
          },
        }],
      })
    )
    .pipe(gulp.dest(paths.images.dev));
});

gulp.task("pngCompress", function (){
  return gulp
    .src(["app/img/**/*.png"], { base: "app/img" })
    .on("error", interceptErrors)
    .pipe(
      sharp({
        formats: [{
          format: 'png',
          pngOptions: {
            quality: 80,
            progressive: true,
            compressionLevel: 9,
            effort: 10,
          },
        }],
      })
    )
    .pipe(gulp.dest(paths.images.dev));
});

gulp.task("svgCompress", function (){
  return gulp
    .src(["app/img/**/*.svg"], { base: "app/img" })
    .on("error", interceptErrors)
    .pipe(svgo())
    .pipe(gulp.dest(paths.images.dev));
});

gulp.task("apacheDown", shell.task('apache2ctl stop'));

gulp.task("apacheUp", shell.task('apache2ctl start'));

gulp.task("cleanBuildDev", function () {
  return gulp.src("build_dev/*", { read: false }).pipe(clean());
});

gulp.task("cleanDev", function () {
  return gulp.src("dev/*", { read: false }).pipe(clean());
});

gulp.task("cleanDist", function () {
  return gulp.src("dist/*", { read: false }).pipe(clean());
});

// Canonical base provenance (C7): the absolute base for every emitted
// canonical href comes from the environment, passed to the spawned Eleventy
// child as ELEVENTY_CANONICAL_BASE_URL. Fail loud before spawning eleventy -
// never bake silently-wrong canonicals (Risk-1).
// Strict shape (scheme + host[:port] only): anything looser lets values
// containing quotes, userinfo, whitespace or newlines through, and those
// break out of the canonical href attribute. .eleventy.js re-validates the
// child's ELEVENTY_CANONICAL_BASE_URL against this same pattern - defence
// in depth (SA-P2).
const CANONICAL_BASE_PATTERN = /^https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?$/;
// Production default for the dist chain: build-dist must never be able to
// inherit the dev-container literal (http://localhost:8079). The 2026-10-15
// dist rebuild (cloud-live 392d404e) baked localhost canonicals into 180
// production pages precisely because build-dist shared eleventyDev's env
// source and the runbook's operator-typed env prefix was omitted.
const CANONICAL_BASE_DEFAULT_PROD = "https://www.genenames.org";

function canonicalBaseError(envVar, base) {
  if (!base || !CANONICAL_BASE_PATTERN.test(base)) {
    return (
      "ERROR: " +
      envVar +
      " is missing or invalid - expected scheme + host[:port] only, no path, query, userinfo, whitespace or quotes (e.g. https://example.org or http://localhost:8079); got: '" +
      base +
      "'"
    );
  }
  return null;
}

function eleventyBuild(base, cb, args) {
  // The spawned CLI resolves .eleventy.js (dir input app / output dev) from
  // its cwd, so no --config/--input/--output flags are needed. The base
  // travels to the child as ELEVENTY_CANONICAL_BASE_URL - .eleventy.js
  // reads only that var and never CANONICAL_BASE_URL (the 2026-10-15
  // provenance firewall), so the dev literal can never leak into a
  // dist-staged build.
  const eleventy = child.spawn("node_modules/.bin/eleventy", args || [], {
    cwd: "/var/www/hgnc",
    env: { ...process.env, ELEVENTY_CANONICAL_BASE_URL: base },
  });

  const eleventyLogger = (buffer) => {
    buffer
      .toString()
      .split(/\n/)
      .forEach((message) => log("Eleventy: " + message));
  };

  eleventy.stdout.on("data", eleventyLogger);
  eleventy.stderr.on("data", eleventyLogger);

  // A spawn failure (ENOENT - the binary missing) emits 'error' on the
  // child, never 'exit' (Node documents that 'exit' "may or may not fire
  // after an error"), so the 'error' listener fails the task through the
  // designed message instead of gulp's internal interception of the
  // listenerless throw (async-done's domain). The settled guard is
  // one-shot: the callback fires exactly once regardless of event order.
  let settled = false;
  const fail = (msg) => {
    if (!settled) {
      settled = true;
      cb(msg);
    }
  };
  eleventy.on("error", (err) =>
    fail("ERROR: failed to spawn Eleventy: " + err.message)
  );
  eleventy.on("exit", (code) =>
    fail(code === 0 ? null : "ERROR: Eleventy process exited with code: " + code)
  );
}

gulp.task("eleventyDev", function (cb) {
  // Dev chain: env-driven via CANONICAL_BASE_URL (dev compose literal
  // http://localhost:8079), fail-loud on missing/invalid.
  const base = process.env.CANONICAL_BASE_URL;
  const err = canonicalBaseError("CANONICAL_BASE_URL", base);
  if (err) {
    cb(err);
    return;
  }
  eleventyBuild(base, cb);
});

gulp.task("eleventyDist", function (cb) {
  // Production chain: defaults to the production origin and reads ONLY
  // CANONICAL_BASE_URL_PROD as an explicit override. It must never read
  // CANONICAL_BASE_URL - that is the dev-container literal, and its
  // leakage into build-dist is the defect this task closes.
  const base =
    process.env.CANONICAL_BASE_URL_PROD || CANONICAL_BASE_DEFAULT_PROD;
  const err = canonicalBaseError("CANONICAL_BASE_URL_PROD", base);
  if (err) {
    cb(err);
    return;
  }
  eleventyBuild(base, cb);
});

gulp.task("eleventyWatch", function (cb) {
  // R1a watch/regeneration wiring: Eleventy's native incremental watcher.
  // Apache on :8079 already serves dev/, so no Eleventy dev-server is
  // started (C5 topology unchanged) and Apache stays up - only the HTML
  // surface regenerates on source/partial edits. Long-running:
  // eleventyBuild calls back only when the child exits, so this task never
  // completes while the watch lives. Same dev base resolution as
  // eleventyDev: CANONICAL_BASE_URL, fail-loud before the spawn.
  const base = process.env.CANONICAL_BASE_URL;
  const err = canonicalBaseError("CANONICAL_BASE_URL", base);
  if (err) {
    cb(err);
    return;
  }
  eleventyBuild(base, cb, ["--watch"]);
});

gulp.task("dev2dist", function () {
  return gulp
    .src(["dev/**/*"], { base: "dev" })
    .on("error", interceptErrors)
    .pipe(gulp.dest("dist"));
});

gulp.task("copyAdmDev", function () {
  return gulp
    .src(
      [
        "app/cpan/**/*",
        "app/img/**/*",
        "app/fonts/**/*",
        "app/json/**/*",
        "app/lib/**/*",
        "app/cgi-bin/**/*",
        "app/partial/**/*",
      ],
      { base: "app" }
    )
    .on("error", interceptErrors)
    .pipe(gulp.dest("dev"));
});

// copyAdmDist: img non-raster statics ride here, extension-scoped. copyAdmDev
// ships app/img wholesale (dev tree), but in build-dist the extension-scoped
// jpgCompress/pngCompress/svgCompress were the only img path into the chain, so
// non-raster statics never reached dist: site.webmanifest (linked by every
// shell layout) 404ed live; favicon.ico, the same-class sibling referenced by
// app/_includes/meta-tags.html:5, is copied with it. Scoped to the two
// extensions deliberately: a wholesale app/img copy would race the parallel
// compressors on same-name files, and .DS_Store (present in app/img/hgnc/) is
// excluded by construction. F6 live-race remediation, ledger row 938 (2026-11-19).
gulp.task("copyAdmDist", function () {
  return gulp
    .src(
      [
        "app/cpan/**/*",
        "app/img/**/*.{ico,webmanifest}",
        "app/fonts/**/*",
        "app/json/**/*",
        "app/lib/**/*",
        "app/cgi-bin/**/*",
        "app/partial/**/*",
      ],
      { base: "app" }
    )
    .on("error", interceptErrors)
    .pipe(gulp.dest("dev"));
});

gulp.task("jsCopyDev", function () {
  return gulp
    .src(["app/js/html5shiv.js"], { base: "app" })
    .on("error", interceptErrors)
    .pipe(gulp.dest("dev"));
});

gulp.task("views", function () {
  return gulp
    .src(viewFiles)
    .pipe(
      templateCache({
        standalone: true,
        transformUrl: function (url) {
          return url.replace("/", "");
        },
      })
    )
    .on("error", interceptErrors)
    .pipe(rename("app.templates.js"))
    .pipe(gulp.dest("./app/js/angularjs/config/"));
});

gulp.task("browserify", function (cb) {
  if (fs.existsSync("./dev/css")) {
    fs.removeSync("./dev/css");
  }
  fs.mkdirSync("./dev/css");
  const jsRE = new RegExp("./app/js/angularjs/(.+.js)");
  const cssRE = new RegExp("app");
  glob("./app/js/angularjs/*-bf.js", {}, function (err, files) {
    _.forEach(files, function (file) {
      log("Browserify: " + file);

      let newFile = file.replace(jsRE, "$1");
      browserify(file, { debug: true })
        .transform(browserifyCss, {
          autoInject: false,
          rootDir: "app",
          processRelativeUrl: function (relativeUrl) {
            var stripQueryStringAndHashFromPath = function (url) {
              return url.split("?")[0].split("#")[0];
            };
            var rootDir = path.resolve(process.cwd(), "dev");
            var relativePath = stripQueryStringAndHashFromPath(relativeUrl);
            var queryStringAndHash = relativeUrl.substring(relativePath.length);
            var prefix = "../node_modules/";
            if (_.startsWith(relativePath, prefix)) {
              var vendorPath =
                "/vendor/" + relativePath.substring(prefix.length);
              var source = path.join(rootDir, relativePath);
              var target = path.join(rootDir, vendorPath);
              if (fs.existsSync(target)) {
                return vendorPath + queryStringAndHash;
              }
              log(
                "Copying file from " +
                JSON.stringify(source) +
                " to " +
                JSON.stringify(target)
              );
              fs.copySync(source, target);

              // Returns a new path string with original query string and hash fragments
              return vendorPath + queryStringAndHash;
            }

            return relativeUrl;
          },
          onFlush: function (options, done) {
            let newCss = options.filename.replace(cssRE, "dev");
            fs.appendFileSync(newCss, options.data);
            // Do not embed CSS into a JavaScript bundle
            done(null);
          },
        })
        .transform(babelify, {
          presets: ["@babel/preset-env"],
          plugins: ["angularjs-annotate"],
        })
        .bundle()
        .on("error", interceptErrors)
        .pipe(source(newFile))
        .pipe(buffer())
        .pipe(gulp.dest("./dev/js"));
    });
  });
  cb();
});

gulp.task("uglifyJS", function (cb) {
  pump(
    [
      gulp.src(["dist/js/*.js"], { base: "dist" }),
      //sourcemaps.init(),
      uglify(),
      //sourcemaps.write('.'),
      gulp.dest("dist"),
    ],
    cb
  );
});

gulp.task("cacheBust", function (cb) {
  pump(
    [
      gulp.src(["dist/**/*.html"], { base: "dist" }),
      cachebust({
        type: "timestamp",
      }),
      gulp.dest("dist"),
    ],
    cb
  );
});

gulp.task("removeComments", function () {
  return gulp
    .src(["dist/**/*.js", "dist/**/*.html"], { base: "dist" })
    .on("error", interceptErrors)
    .pipe(strip())
    .pipe(gulp.dest("dist"));
});

gulp.task("uglifyCSS", () => {
  return gulp
    .src(["dist/css/*.css"], { base: "dist" })
    .pipe(
      cleanCSS(
        {
          debug: true,
          level: {
            1: {
              all: true,
              specialComments: 0,
            },
            2: {
              mergeAdjacentRules: true, // controls adjacent rules merging; defaults to true
              mergeIntoShorthands: true, // controls merging properties into shorthands; defaults to true
              mergeMedia: true, // controls `@media` merging; defaults to true
              mergeNonAdjacentRules: true, // controls non-adjacent rule merging; defaults to true
              mergeSemantically: false, // controls semantic merging; defaults to false
              overrideProperties: true, // controls property overriding based on understandability; defaults to true
              removeEmpty: true, // controls removing empty rules and nested blocks; defaults to `true`
              reduceNonAdjacentRules: true, // controls non-adjacent rule reducing; defaults to true
              removeDuplicateFontRules: true, // controls duplicate `@font-face` removing; defaults to true
              removeDuplicateMediaBlocks: true, // controls duplicate `@media` removing; defaults to true
              removeDuplicateRules: true, // controls duplicate rules removing; defaults to true
              removeUnusedAtRules: false, // MUST BE FALSE! controls unused at rule removing; defaults to false (available since 4.1.0)
              restructureRules: false, // controls rule restructuring; defaults to false
              skipProperties: [], // controls which properties won't be optimized, defaults to `[]` which means all will be optimized (since 4.1.0)
            },
          },
        },
        (details) => {
          console.log(`${details.name}: ${details.stats.originalSize}`);
          console.log(`${details.name}: ${details.stats.minifiedSize}`);
        }
      )
    )
    .pipe(gulp.dest("dist"));
});

gulp.task("purgecss", () => {
  return gulp
    .src(["dist/css/*.css"], { base: "dist" })
    .pipe(
      purgecss({
        content: ["dist/**/*.html", "dist/**/*.js"],
        whitelist: ["fa-arrows-up-down-left-right"]
      })
    )
    .pipe(gulp.dest("dist"));
});

gulp.task(
  "build-dev",
  gulp.series(
    "apacheDown",
    "cleanDev",
    "eleventyDev",
    gulp.parallel("copyAdmDev", gulp.series("views", "browserify")),
    "jsCopyDev",
    "apacheUp"
  )
);

// build-dist deliberately chains through the dev tree: copyAdmDist and jsCopyDev
// both dest dev because the dev tree is the staging ground - dev2dist then copies
// dev/** -> dist (a task named copyAdmDist writing to dev looks like a bug until
// this is known). eleventyDist leaves dev/ carrying production canonicals until the
// dev rebuild - see the superproject README rebuild runbook (R6W.4 lesson).
gulp.task(
  "build-dist",
  gulp.series(
    "apacheDown",
    "cleanDev",
    "eleventyDist",
    gulp.parallel(
      "copyAdmDist",
      "jpgCompress",
      "pngCompress",
      "svgCompress",
      gulp.series("views", "browserify")
    ),
    "jsCopyDev",
    "cleanDist",
    "dev2dist",
    "removeComments",
    "purgecss",
    gulp.parallel("cacheBust", "uglifyJS", "uglifyCSS"),
    "apacheUp"
  )
);