# Jekyll baseline of record — F1 static page-parity gate

This file is the baseline record of the F1 static page-parity gate (`server/hgnc/app/t/static_page_parity.t`). The gate walks the built `dev/` tree (and, from F1 Task 3, the built `dist/` tree) and compares every page byte-for-byte (path set + byte size + SHA-256) against the pinned manifests in this directory (`dev-pages.tsv`, and `dist-pages.tsv` from Task 3). The rows below pin the exact provenance and toolchain the pinned manifests were produced with; live divergence from them is a regeneration trigger (see the regeneration protocol at the end), never a silent re-capture. All values are recorded verbatim as-found.

## Dev baseline — captured 2026-12-08 (F1 Task 2)

| Row of record | Value (as-found) |
| --- | --- |
| Effort-tip SHA built from | `8647e0e7855d7e1d28afdb277c7ec847eb2d3fc9` — `git -C server rev-parse HEAD` at build time (branch `task-F1.2` off `eleventy-swap`) |
| Build command of record | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'` (in-container only; dev canonicals from container env `CANONICAL_BASE_URL=http://localhost:8079`) |
| Capture date | 2026-12-08 (UTC; build window ~11:37–11:40Z) |
| Manifest | `baseline/dev-pages.tsv` — 193 pages (192 `*.html` + 1 tree-root `robots.txt`), 23842 bytes, 1 `#` comment header + 193 sorted path rows; tool summary line: `wrote baseline/dev-pages.tsv: 193 pages (192 *.html, 1 robots.txt), 23842 bytes, captured from tree dev` |
| Page count as-found | 193 (expected ~192 `*.html` + `robots.txt`; floor ≥150 — as-found is above the floor) |
| Determinism outcome | byte-identical double build: second `gulp build-dev` (exit 0), scratch capture to superproject `.tmp/f1-task2-dev-determinism.tsv` (gitignored), `cmp baseline/dev-pages.tsv ../../.tmp/f1-task2-dev-determinism.tsv` silent, exit 0 |

Pre-capture state (recorded, not repaired): the on-disk `dev/` tree carried mixed build mtimes (`dev/index.html` 2026-12-04 16:18:37, `dev/robots.txt` 2026-11-10 15:44:20) — not guaranteed to be a faithful build of the effort tip. The in-container rebuild above is the act that made it one. Observation from the rebuild: Jekyll re-renders pages every build (fresh `*.html` mtimes) but does not rewrite byte-identical static copies, so `robots.txt` keeps its historical mtime across rebuilds — page bytes, not mtimes, are the parity record, and the double-build `cmp` above is the content-stability evidence.

## Toolchain of record (in-container, `hgnc-webserver-dev`)

- `docker exec hgnc-webserver-dev sh -c 'jekyll -v'` → `jekyll 4.4.1`
- `docker exec hgnc-webserver-dev sh -c 'ruby -v'` → `ruby 3.3.7 (2025-01-15 revision be31f993d7) [aarch64-linux-gnu]`
- `docker inspect --format '{{.Image}}' hgnc-webserver-dev` → `sha256:eb36693e79e315c343e8bd2e7bd97a3c95b6a1ba7be9a59425b988fc432f70a2`

Full `gem list` (verbatim):

```text
abbrev (default: 0.1.2)
addressable (2.9.2)
base64 (default: 0.2.0)
benchmark (default: 0.3.0)
bigdecimal (default: 3.1.5)
bundler (4.0.23, default: 2.5.22)
cgi (default: 0.4.1)
colorator (1.1.0)
concurrent-ruby (1.3.8)
csv (default: 3.2.8)
date (default: 3.3.4)
debug (1.9.2)
delegate (default: 0.3.1)
did_you_mean (1.6.3)
digest (default: 3.1.1)
drb (default: 2.2.0)
em-websocket (0.5.3)
english (default: 0.8.0)
erb (default: 4.0.3)
error_highlight (default: 0.6.0)
etc (default: 1.4.3)
eventmachine (1.2.7)
fcntl (default: 1.1.0)
ffi (1.17.4 aarch64-linux-gnu)
fiddle (default: 1.1.2)
fileutils (default: 1.7.2)
find (default: 0.2.0)
forwardable (default: 1.3.3)
forwardable-extended (2.6.0)
getoptlong (default: 0.2.1)
google-protobuf (4.36.2 aarch64-linux-gnu)
http_parser.rb (0.8.1)
i18n (1.15.2)
io-console (default: 0.7.1)
io-nonblock (default: 0.3.0)
io-wait (default: 0.3.1)
ipaddr (default: 1.2.6)
irb (default: 1.13.1)
jekyll (4.4.1)
jekyll-sass-converter (3.1.0)
jekyll-watch (2.2.1)
json (default: 2.7.2)
kramdown (2.5.2)
kramdown-parser-gfm (1.1.0)
liquid (4.0.4)
listen (3.10.1)
logger (default: 1.6.0)
matrix (0.4.2)
mercenary (0.4.0)
minitest (5.25.4, 5.20.0)
mutex_m (default: 0.2.0)
net-ftp (0.3.4)
net-http (default: 0.4.1)
net-imap (0.4.9.1)
net-pop (0.1.2)
net-protocol (default: 0.2.2)
net-smtp (0.4.0.1)
net-telnet (0.2.0)
nkf (default: 0.1.3)
nokogiri (1.19.6 aarch64-linux-gnu)
observer (default: 0.1.2)
open-uri (default: 0.4.1)
open3 (default: 0.2.1)
openssl (default: 3.2.0)
optparse (default: 0.4.0)
ostruct (default: 0.6.0)
pathname (default: 0.3.0)
pathutil (0.16.2)
power_assert (2.0.3)
pp (default: 0.5.0)
prettyprint (default: 0.2.0)
prime (0.1.2)
prism (default: 0.19.0)
pstore (default: 0.1.3)
psych (default: 5.1.2)
public_suffix (7.0.5)
racc (1.7.3)
rake (13.4.2, 13.2.1, 13.1.0)
rb-fsevent (0.11.2)
rb-inotify (0.11.1)
rbs (3.4.0)
rdoc (default: 6.6.3.1)
readline (default: 0.0.4)
reline (default: 0.5.10)
resolv (default: 0.3.1)
resolv-replace (default: 0.1.1)
rexml (3.4.4, 3.3.9)
rinda (default: 0.2.0)
rouge (4.7.0)
rss (0.3.1)
ruby2_keywords (default: 0.0.5)
rubygems-update (3.6.3)
safe_yaml (1.0.5)
sass-embedded (1.107.1 aarch64-linux-gnu)
sdbm (1.0.0)
securerandom (default: 0.3.1)
set (default: 1.1.0)
shellwords (default: 0.2.0)
singleton (default: 0.2.0)
stringio (default: 3.1.1)
strscan (default: 3.0.9)
syntax_suggest (default: 2.0.1)
syslog (default: 0.1.2)
tempfile (default: 0.2.1)
terminal-table (3.0.2)
test-unit (3.6.2, 3.6.1)
time (default: 0.3.0)
timeout (default: 0.4.1)
tmpdir (default: 0.2.0)
tsort (default: 0.2.0)
typeprof (0.21.9)
un (default: 0.3.0)
unicode-display_width (2.6.0)
uri (default: 0.13.1)
weakref (default: 0.1.3)
webrick (1.8.1)
xmlrpc (0.3.3)
yaml (default: 0.3.0)
zlib (default: 3.1.1)
```

## Regeneration protocol (summary)

A regeneration is its own single commit on the effort branch — `chore(baseline): regenerate Jekyll baseline (<trigger>)` — touching only `baseline/` files; the gate file is never touched by a regen. Triggers: Jekyll-side drift (live `jekyll -v` / `gem list` / container image ID diverging from this file) or content landing on the effort branch. Regen procedure: re-run the build command of record in-container (exit 0), then from `server/hgnc`: `perl baseline/capture-manifest.pl dev baseline/dev-pages.tsv --regen` (the tool refuses to overwrite without `--regen`), re-verify the double-build determinism `cmp`, and update this file's rows to the new as-found values in the same commit.

## Dist baseline — F1 Task 3 (to be appended below)

*(F1 Task 3 appends here: the dist build command of record, `dist-pages.tsv`, the promoted-tip cross-check divergence classes, and the R5c counts of record — appended, not rewritten, leaving the rows above untouched.)*
