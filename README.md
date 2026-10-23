# hgnc-website-container: branch hgnc-dev
Contains the dev HGNC website

Please develop this container by using the https://github.com/HGNC/hgnc-website-dev-stack project.

## Root map

One line per operational entry at this submodule root (the runbooks behind them live in the superproject — see the last line):

- `build.sh` — image provisioning: apt packages, the cpan/perl stack, ruby/jekyll and node/gulp/karma build tooling; invoked by the Dockerfile `RUN`.
- `run.sh` — container start: postfix + `apache2ctl start`, plus an every-start `npm install && gulp build-dev` rebuild (the pid-gate always fires — that rebuild is what consumes `CANONICAL_BASE_URL` on each start).
- `Dockerfile` — builds the webserver image: ARG→ENV passthrough for the DB/Solr/etc. hosts, COPY + `RUN` of `build.sh`, `run.sh` as ENTRYPOINT.
- `conf.d/jekyll.conf` — the Apache vhost split: **:8079** serves the dev tree (`DocumentRoot /var/www/hgnc/dev`, `dev-server-startup.pl`), **:8080** the dist tree (`/var/www/hgnc/dist`, `dist-server-startup.pl`); `/perl-status` (Apache2::Status) is exposed on both vhosts (see the superproject SECURITY.md).
- `dev-server-startup.pl` / `dist-server-startup.pl` — per-tree mod_perl `PerlPostConfigRequire` module preload (8079 dev / 8080 dist respectively).
- `hgnc/gulpfile.js` — the `build-dev` / `build-dist` targets (the dev tree is the staging ground; `dev2dist` promotes it into `dist/`).
- `hgnc/karma.conf.js` — the full JS suite, which carries pre-existing baseline failures of record; `hgnc/karma-canonical.conf.js` is the scoped, green run the gates use.
- Runbooks — fast-auth trap, VGNC dump/db-name reconciliation, solr-restore, stack-proof verify, rebuilds — live in the superproject: [`../README.md`](../README.md).
