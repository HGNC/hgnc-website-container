#!/bin/sh
#
# F2b Task 1 — golden corpus capture driver (in-container, dash-clean).
#
# Modes:
#   real    Copy app/ to a scratch dir (tar pipe), install the two capture
#           hooks (the markdown converter plugin zz_f2b_capture_markdown.rb
#           + the toc_generate wrapper written by wrap_toc.rb) into the
#           SCRATCH copy only, run the Jekyll of record with the F1 build
#           flags of record, prove the scratch build byte-faithful to
#           baseline/dev-pages.tsv (minus the 8 gulp-copied fonts/ pages),
#           then publish the real corpora:
#             test/fixtures/markdown/<source path>/source.md|expected.html
#             test/fixtures/toc/<url path>/input.html|expected.html
#   cases   Run the three synthetic-case suites over the authored inputs
#           under test/golden/cases/ and publish their expected files:
#             kramdown    test/golden/cases/kramdown/*.md -> a scratch app
#                         (_cases/*.md, a Jekyll collection is the
#                         config-level way to make Jekyll run authored .md
#                         files through the same markdown converter hook)
#                         -> test/fixtures/kramdown-cases/
#                         <case>.source.md|expected.html
#             nokogiri    test/golden/cases/nokogiri/*.in.html ->
#                         test/golden/oracle.rb (the exact tocGenerator.rb
#                         expression, Nokogiri 1.19.6 / libxml2 2.13.9) ->
#                         test/fixtures/nokogiri-cases/<case>.expected.html
#             toc         test/golden/cases/toc/*.in.html -> the UNMODIFIED
#                         app/_plugins/tocGenerator.rb under a stub Liquid
#                         @context (also oracle.rb) ->
#                         test/fixtures/toc-cases/<case>.expected.html
#           (nokogiri/toc suites: 2026-12-11 P2-1 amendment, Task 2.)
#           A suite with zero authored cases wipes its stale fixture dir
#           and keeps it absent (no error); the manifest is still rewritten.
#
# Both modes rewrite test/fixtures/MANIFEST.tsv (path <TAB> bytes <TAB>
# sha256, sorted, lowercase hex — the F1 TSV convention): the walk covers
# EVERY file under test/fixtures/ except MANIFEST.tsv itself (a manifest
# cannot pin its own sha256), so whichever mode runs last writes the
# complete manifest.
#
# Fixture path encodings (the layout later tasks' Verify lines depend on):
#   markdown/<source path>/  — the document's path relative to app/ with
#       its slashes and extension kept as directory names (e.g.
#       about/index.md/, news/announcements/_posts/<file>.md/);
#   toc/<url path>/  — the page URL without leading/trailing slash (e.g.
#       URL /help/faq/ -> toc/help/faq/); a root URL "/" (none today)
#       would be encoded as the literal directory "_root".
#   kramdown-cases/<case>.source.md|<case>.expected.html — flat, one pair
#       per authored case; a case file without front matter gets an empty
#       front matter prepended in the scratch copy (Jekyll reads only
#       front-matter files as collection documents), so the captured
#       source is the file body either way.
#   nokogiri-cases/ and toc-cases/ — flat, <case>.expected.html only (the
#       authored .in.html input lives under test/golden/cases/).
#
# Determinism: scratch is /tmp/f2b-golden (in-container, never the bind
# mount), wiped at the start of every run; no timestamps, no scratch or
# host paths ever enter fixture bytes or the manifest; the manifest is
# sorted (LC_ALL=C) so a re-capture diffs as pure content. Re-running a
# mode must leave the committed fixtures byte-identical — proven by the
# task's Verify via the manifest sha256 before/after.
#
# No argument: usage + exit 2 (the conservative choice — a mode must be
# named; an accidental bare run must never silently rebuild fixtures).
#
# Jekyll of record (baseline/BASELINE.md): jekyll 4.4.1, ruby 3.3.7,
# kramdown 2.5.2, nokogiri 1.19.6. The build flags mirror the F1 build of
# record (the pre-F2a gulpfile jekyllDev task):
#   jekyll build --config _config.yml,_config.build.yml,<scratch url.yml>
#     --source <scratch app> --destination <scratch out>
# with url: = the container's CANONICAL_BASE_URL (the dev literal).
# Jekyll runs ONLY here, against a scratch copy, to a scratch destination —
# never with --source app --destination dev; dev/ is untouched by this
# script. The .jekyll-cache lands inside the scratch source (jekyll
# site.rb resolves cache_dir against the source), never in the repo tree.

set -eu

ROOT=$(cd "$(dirname "$0")/../.." && pwd)
SCRATCH=/tmp/f2b-golden
FIXTURES=$ROOT/test/fixtures
MODE=${1:-}

usage() {
  echo "usage: sh test/golden/capture.sh <real|cases>" >&2
  echo "  real   capture the real corpora (markdown pairs, toc pairs) from a scratch Jekyll build" >&2
  echo "  cases  capture the authored synthetic cases (kramdown via a scratch Jekyll build; nokogiri + toc via oracle.rb; zero authored cases per suite: no-op)" >&2
  exit 2
}

[ "$MODE" = "real" ] || [ "$MODE" = "cases" ] || usage

# Shared manifest writer: every file under test/fixtures/ (relative path,
# / separators) except MANIFEST.tsv itself, sorted in byte order, one
# "path<TAB>bytes<TAB>sha256" row each, plus a '#' comment header. Written
# via a scratch file outside the fixtures tree so the walk never sees it.
write_manifest() {
  # $SCRATCH too: `cases` on a fresh container (no prior `real` run) must
  # still be able to rewrite the manifest without a missing-dir failure.
  mkdir -p "$FIXTURES" "$SCRATCH"
  {
    printf '# golden fixture manifest - format: path <TAB> bytes <TAB> sha256 (lowercase hex); # lines are comments; covers every file under test/fixtures/ except MANIFEST.tsv itself (a manifest cannot pin its own sha256)\n'
    (
      cd "$FIXTURES"
      find . -type f | sed 's|^\./||' | grep -v '^MANIFEST\.tsv$' | LC_ALL=C sort |
        while IFS= read -r rel; do
          bytes=$(wc -c < "$rel" | tr -d ' ')
          sha=$(sha256sum "$rel" | cut -d ' ' -f1)
          printf '%s\t%s\t%s\n' "$rel" "$bytes" "$sha"
        done
    )
  } > "$SCRATCH/MANIFEST.tsv.new"
  mv "$SCRATCH/MANIFEST.tsv.new" "$FIXTURES/MANIFEST.tsv"
}

mode_real() {
  if [ -z "${CANONICAL_BASE_URL:-}" ]; then
    echo "FATAL: CANONICAL_BASE_URL is not set (expected the dev container literal http://localhost:8079)" >&2
    exit 1
  fi

  rm -rf "$SCRATCH"
  mkdir -p "$SCRATCH/app" "$SCRATCH/out" "$SCRATCH/md" "$SCRATCH/toc"

  # tar pipe: byte-faithful copy of app/ (dotfiles included) into scratch.
  tar -C "$ROOT/app" -cf - . | tar -C "$SCRATCH/app" -xf -
  n_src=$(find "$ROOT/app" -type f | wc -l | tr -d ' ')
  n_copy=$(find "$SCRATCH/app" -type f | wc -l | tr -d ' ')
  if [ "$n_src" != "$n_copy" ]; then
    echo "FATAL: scratch copy of app/ is incomplete ($n_src source files vs $n_copy copied)" >&2
    exit 1
  fi

  # Install the two capture hooks into the SCRATCH copy only (the repo's
  # app/_plugins is never touched).
  cp "$ROOT/test/golden/jekyll/zz_f2b_capture_markdown.rb" "$SCRATCH/app/_plugins/"
  ruby "$ROOT/test/golden/jekyll/wrap_toc.rb" "$SCRATCH/app/_plugins/tocGenerator.rb"

  # The url override, in the same shape the F1 gulpfile jekyllBuild wrote
  # (JSON.stringify quoting): url: "http://localhost:8079"
  printf 'url: "%s"\n' "$CANONICAL_BASE_URL" > "$SCRATCH/url.yml"

  # The F1 build flags of record, against scratch source/destination only.
  # cwd must be the hgnc root so _config.yml/_config.build.yml resolve.
  (
    cd "$ROOT"
    F2B_MD_DIR=$SCRATCH/md F2B_TOC_DIR=$SCRATCH/toc \
      jekyll build --config _config.yml,_config.build.yml,"$SCRATCH/url.yml" \
        --source "$SCRATCH/app" --destination "$SCRATCH/out"
  )

  # Faithfulness proof BEFORE publishing anything: the scratch build must
  # reproduce the F1 baseline page-for-page, byte-for-byte, except the 8
  # fonts/ pages gulp copies outside any Jekyll build. A mismatch prints
  # the diff and aborts without touching test/fixtures/.
  perl "$ROOT/baseline/capture-manifest.pl" "$SCRATCH/out" "$SCRATCH/pages.tsv"
  grep -v '^#' "$SCRATCH/pages.tsv" | grep -v '^fonts/' > "$SCRATCH/pages-real.tsv"
  grep -v '^#' "$ROOT/baseline/dev-pages.tsv" | grep -v '^fonts/' > "$SCRATCH/pages-base.tsv"
  if ! cmp -s "$SCRATCH/pages-real.tsv" "$SCRATCH/pages-base.tsv"; then
    echo "FATAL: scratch Jekyll build is NOT byte-faithful to baseline/dev-pages.tsv (minus the 8 gulp-copied fonts/ pages) - fixtures NOT published" >&2
    diff "$SCRATCH/pages-base.tsv" "$SCRATCH/pages-real.tsv" >&2 || true
    exit 1
  fi

  # Publish (the only writer of test/fixtures/**): wipe this mode's corpora
  # first so removed documents never linger, then copy from scratch.
  rm -rf "$FIXTURES/markdown" "$FIXTURES/toc"
  mkdir -p "$FIXTURES"
  cp -R "$SCRATCH/md" "$FIXTURES/markdown"
  cp -R "$SCRATCH/toc" "$FIXTURES/toc"

  md_pairs=$(find "$FIXTURES/markdown" -type f -name expected.html | wc -l | tr -d ' ')
  toc_in=$(find "$FIXTURES/toc" -type f -name input.html | wc -l | tr -d ' ')
  toc_exp=$(find "$FIXTURES/toc" -type f -name expected.html | wc -l | tr -d ' ')

  write_manifest
  manifest_rows=$(grep -c . "$FIXTURES/MANIFEST.tsv" | tr -d ' ')

  echo "FAITHFUL: scratch Jekyll build == baseline/dev-pages.tsv minus the 8 gulp-copied fonts/ pages"
  echo "markdown pairs: $md_pairs (source.md + expected.html per converted document)"
  echo "toc invocations: $toc_in input.html, $toc_exp expected.html (changed), $((toc_in - toc_exp)) identity (input-only)"
  echo "manifest: $manifest_rows rows over test/fixtures/ (incl. the comment header)"
}

cases_kramdown() {
  cases_src=$ROOT/test/golden/cases/kramdown

  # Zero authored cases: nothing to build; the kramdown-cases fixture dir
  # must stay absent (stale fixtures from removed cases are wiped).
  if [ ! -d "$cases_src" ] || [ -z "$(ls "$cases_src"/*.md 2>/dev/null)" ]; then
    echo "kramdown cases: none authored - nothing to capture (test/fixtures/kramdown-cases stays absent)"
    rm -rf "$FIXTURES/kramdown-cases"
    return 0
  fi

  rm -rf "$SCRATCH"
  mkdir -p "$SCRATCH/cases-app/_plugins" "$SCRATCH/cases-app/_cases" \
    "$SCRATCH/cases-out" "$SCRATCH/cases-md"

  cp "$ROOT/test/golden/jekyll/zz_f2b_capture_markdown.rb" "$SCRATCH/cases-app/_plugins/"

  for f in "$cases_src"/*.md; do
    [ -f "$f" ] || continue
    base=$SCRATCH/cases-app/_cases/${f##*/}
    if [ "$(head -n 1 "$f")" = "---" ]; then
      cp "$f" "$base"
    else
      # Jekyll reads only front-matter files as collection documents; an
      # authored plain-markdown case gets an empty front matter prepended
      # in the scratch copy so it still converts (captured source = body).
      printf '%s\n' '---' '---' '' > "$base"
      cat "$f" >> "$base"
    fi
  done

  # The collection declaration that makes Jekyll render _cases/*.md
  # through the same kramdown converter the real build uses.
  printf 'collections:\n  cases:\n    output: true\n' > "$SCRATCH/cases-config.yml"

  (
    cd "$ROOT"
    F2B_MD_DIR=$SCRATCH/cases-md \
      jekyll build --config _config.yml,_config.build.yml,"$SCRATCH/cases-config.yml" \
        --source "$SCRATCH/cases-app" --destination "$SCRATCH/cases-out"
  )

  # Publish: flatten the keyed dumps (_cases/<case>.md/{source.md,
  # expected.html}) to the flat kramdown-cases fixture layout.
  rm -rf "$FIXTURES/kramdown-cases"
  mkdir -p "$FIXTURES/kramdown-cases"
  for d in "$SCRATCH/cases-md/_cases"/*.md; do
    [ -d "$d" ] || continue
    name=${d##*/}
    name=${name%.md}
    cp "$d/source.md" "$FIXTURES/kramdown-cases/$name.source.md"
    cp "$d/expected.html" "$FIXTURES/kramdown-cases/$name.expected.html"
  done

  n_cases=$(find "$FIXTURES/kramdown-cases" -type f -name '*.expected.html' | wc -l | tr -d ' ')
  echo "kramdown cases: $n_cases captured (source.md + expected.html per authored case)"
}

# The nokogiri and toc suites are standalone Ruby (oracle.rb) — no Jekyll
# build, no scratch app. Stale fixtures for removed cases are wiped before
# each run; a zero-case suite keeps its fixture dir absent.
cases_oracle() {
  suite=$1
  cases_src=$ROOT/test/golden/cases/$suite
  fixtures_dst=$FIXTURES/$suite-cases

  if [ ! -d "$cases_src" ] || [ -z "$(ls "$cases_src"/*.in.html 2>/dev/null)" ]; then
    echo "$suite cases: none authored - nothing to capture (test/fixtures/$suite-cases stays absent)"
    rm -rf "$fixtures_dst"
    return 0
  fi

  rm -rf "$fixtures_dst"
  ruby "$ROOT/test/golden/oracle.rb" "$suite" "$cases_src" "$fixtures_dst"
}

mode_cases() {
  cases_kramdown
  cases_oracle nokogiri
  cases_oracle toc
  # The single manifest rewrite of this mode: covers every fixture of every
  # suite (plus the real corpora if an earlier `real` run captured them).
  write_manifest
}

if [ "$MODE" = "real" ]; then
  mode_real
else
  mode_cases
fi
