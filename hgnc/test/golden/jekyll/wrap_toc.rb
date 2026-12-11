# frozen_string_literal: true

# F2b Task 1 — installs the toc_generate capture wrapper into the SCRATCH
# COPY of app/_plugins/tocGenerator.rb (capture.sh copies app/ to scratch
# first; the repo's app/_plugins/tocGenerator.rb is never modified).
#
# Why an in-place edit of the same module rather than a separate plugin:
# Liquid::Template.register_filter merges filter modules into the strainer;
# for a name defined in more than one registered module the strainer keeps
# the FIRST definition it saw, so a later "override" plugin would be dead
# code — tocGenerator.rb registers first. The only way to interpose is to
# edit the module itself: rename toc_generate -> toc_generate_orig and add
# a public wrapper in front of `private`.
#
# The wrapper (inserted below) captures, keyed by the page URL the filter
# runs for (the Liquid context's registers[:page], the same context the
# original plugin reads via @context), for every toc_generate invocation:
#
#   <F2B_TOC_DIR>/<url path>/input.html     (the filter input, always)
#   <F2B_TOC_DIR>/<url path>/expected.html  (the output, only when changed)
#
# plus two hard assertions: a page URL may invoke the filter only once
# (more than once is ambiguous — the spec says stop, not guess), and a
# changed output must carry both id="tocAnchor-..." and the TOC container
# markup. Both failures abort the Jekyll build, so capture.sh fails loudly.
#
# Capturing is inert unless F2B_TOC_DIR is set (the passthrough then makes
# the wrapped file behave identically to the original).
#
# usage: ruby wrap_toc.rb <scratch-copy-of-tocGenerator.rb>
# exit status: 0 = wrapped in place; non-zero = anchor not found (the
# tocGenerator.rb of record changed shape — a stop-and-report, never a
# best-effort edit).

abort "usage: ruby wrap_toc.rb <scratch copy of tocGenerator.rb>" if ARGV.empty?
path = ARGV[0]
src = File.read(path)

if src.include?("toc_generate_orig")
  abort "wrap_toc: #{path} already wrapped"
end

rename_anchor = "   def toc_generate(html)"
private_anchor = "\nprivate\n"

rename_count = src.scan(/(?=#{Regexp.escape(rename_anchor)})/).length
private_count = src.scan(/(?=#{Regexp.escape(private_anchor)})/).length
abort "wrap_toc: 'def toc_generate(html)' not found exactly once (found #{rename_count})" unless rename_count == 1
abort "wrap_toc: 'private' separator not found exactly once (found #{private_count})" unless private_count == 1

# Non-interpolating heredoc: the wrapper is inserted verbatim (its own
# #{} interpolations belong to the wrapped plugin at build time).
wrapper = <<~'RUBY'

  # F2b Task 1 — capture wrapper (scratch builds only; written by
  # test/golden/jekyll/wrap_toc.rb). Keyed by page URL; see wrap_toc.rb.
  F2B_TOC_SEEN = {}

  def toc_generate(html)
    f2b_out = toc_generate_orig(html)
    f2b_dir = ENV["F2B_TOC_DIR"]
    if f2b_dir && !f2b_dir.empty?
      f2b_page = @context ? @context.registers[:page] : nil
      f2b_url = f2b_page ? f2b_page["url"] : nil
      if f2b_url.nil? || f2b_url.to_s.empty?
        raise "F2b TOC capture: no page URL in the Liquid context - cannot key the TOC corpus"
      end
      f2b_url = f2b_url.to_s
      if F2B_TOC_SEEN.key?(f2b_url)
        raise "F2b TOC capture: page URL #{f2b_url} invoked toc_generate more than once - refusing to pick a pair"
      end
      F2B_TOC_SEEN[f2b_url] = true
      # Root URL encoding: "/" has no usable path segment, so it is encoded
      # as the literal directory name "_root" (documented in capture.sh).
      f2b_key = f2b_url == "/" ? "_root" : f2b_url.sub(%r{\A/}, "").sub(%r{/\z}, "")
      require "fileutils"
      f2b_target = File.join(f2b_dir, f2b_key)
      FileUtils.mkdir_p(f2b_target)
      File.binwrite(File.join(f2b_target, "input.html"), html)
      if f2b_out != html
        unless f2b_out.include?('id="tocAnchor-') && f2b_out.include?('id="toc-container"')
          raise "F2b TOC capture: changed output for #{f2b_url} lacks the TOC anchors/container"
        end
        File.binwrite(File.join(f2b_target, "expected.html"), f2b_out)
      end
    end
    f2b_out
  end
RUBY

src = src.sub(rename_anchor, "   def toc_generate_orig(html)")
src = src.sub(private_anchor, "\n#{wrapper}\nprivate\n")

File.write(path, src)
warn "wrap_toc: wrapped #{path} (toc_generate -> toc_generate_orig + capture wrapper)"
