# frozen_string_literal: true

# F2b Task 1 — markdown golden capture plugin (SCRATCH BUILDS ONLY).
#
# This file is installed by test/golden/capture.sh into the scratch copy of
# app/ (never into the repo's app/ — the repo's _plugins stays untouched).
# It captures, for every markdown document the Jekyll of record converts,
# the pair the F2b markdown port must reproduce byte-for-byte:
#
#   <F2B_MD_DIR>/<document path relative to app/>/source.md     (post-Liquid markdown)
#   <F2B_MD_DIR>/<document path relative to app/>/expected.html (kramdown output)
#
# Why a converter wrapper: Jekyll 4.4.1's Renderer (lib/jekyll/renderer.rb)
# fires :pre_render, renders the document's own Liquid, then calls
# convert(...) and REPLACES document.content with the converted HTML at
# renderer.rb:85. After that moment the original markdown is gone from the
# document object, so the #convert wrapper is the only seam that sees both
# sides of the pair.
#
# Why keyed by the :pre_render document: excerpts are re-rendered through
# Liquid + the markdown converter (jekyll-4.4.1 excerpt.rb, Excerpt#output
# -> Renderer#run), but Excerpt#trigger_hooks is a no-op (excerpt.rb:
# "def trigger_hooks(*); end"), so an excerpt's conversion fires NO
# :pre_render hook. It therefore lands under whatever document is pending —
# and the pending document's own conversion always runs afterwards inside
# the same Renderer#render_document call, overwriting it. The 181 real
# markdown documents (111 posts + 70 pages) are each captured exactly once.
#
# Capturing is inert unless F2B_MD_DIR is set, so an accidentally-installed
# copy changes no build behavior.
#
# Dumped only by capture.sh (the single writer of test/fixtures/**); file
# bytes are raw UTF-8, no timestamps, no scratch/host paths in the content.

require "fileutils"

module F2bGoldenMarkdownCapture
  # document object => [post-Liquid markdown source, kramdown HTML output]
  PAIRS = {}

  class << self
    attr_accessor :pending
  end

  # Pages render through Renderer#run too (jekyll-4.4.1 page.rb /
  # convertible.rb -> do_layout -> Renderer#run), and Page#trigger_hooks
  # fires :pages, while Document#trigger_hooks fires :documents.
  Jekyll::Hooks.register :pages, :pre_render do |page, _payload|
    F2bGoldenMarkdownCapture.pending = page
  end

  Jekyll::Hooks.register :documents, :pre_render do |doc, _payload|
    F2bGoldenMarkdownCapture.pending = doc
  end

  # Dump once every document and page has been rendered (jekyll-4.4.1
  # site.rb :post_render trigger); relative_path is relative to the source
  # root, so the scratch location never leaks into the fixture paths.
  Jekyll::Hooks.register :site, :post_render do |_site|
    dir = ENV["F2B_MD_DIR"]
    next if dir.nil? || dir.empty?

    PAIRS.each do |doc, (source, output)|
      target = File.join(dir, doc.relative_path.to_s)
      FileUtils.mkdir_p(target)
      File.binwrite(File.join(target, "source.md"), source)
      File.binwrite(File.join(target, "expected.html"), output)
    end
    warn "f2b markdown capture: #{PAIRS.length} pairs -> #{dir}"
  end
end

# The converter wrapper itself. jekyll-4.4.1 picks Jekyll::Converters::
# Markdown for .md/.markdown documents (Renderer#converters), and the
# Jekyll::Converters::Markdown#convert method is the one kramdown entry
# point for every markdown document in the build.
Jekyll::Converters::Markdown.class_eval do
  alias_method :f2b_convert_without_capture, :convert

  def convert(content)
    output = f2b_convert_without_capture(content)
    doc = F2bGoldenMarkdownCapture.pending
    # Later writes for the same key win: the document's own conversion
    # always follows any excerpt conversion attributed to it (see the
    # module comment), so the final pair per document is the real one.
    F2bGoldenMarkdownCapture::PAIRS[doc] = [content, output] if doc && ENV["F2B_MD_DIR"]
    output
  end
end
