# frozen_string_literal: true

# F2b Task 2 — the synthetic-case oracles (2026-12-11 P2-1 amendment: F2b-owned
# tooling; the toc oracle is placed here so Task 3 stays port-only and consumes
# it). Standalone Ruby — no Jekyll build: the cases are authored inputs, and
# the expected outputs are the real implementations' own bytes.
#
# usage: ruby test/golden/oracle.rb <nokogiri|toc> <cases-dir> <fixtures-dir>
#
#   nokogiri  For every <cases-dir>/<case>.in.html, runs the EXACT expression
#             app/_plugins/tocGenerator.rb ends with —
#               Nokogiri::HTML(input).css('body').children
#                 .to_xhtml(indent:3, indent_text:" ")
#             — and writes <fixtures-dir>/<case>.expected.html. The toolchain
#             of record (baseline/BASELINE.md): Nokogiri 1.19.6 on libxml2
#             2.13.9, Ruby 3.3.7.
#
#   toc       For every <cases-dir>/<case>.in.html, loads the UNMODIFIED
#             app/_plugins/tocGenerator.rb under a stub Liquid @context
#             (the only @context reads the plugin makes are
#             environments.first["page"]["noToc"] and
#             registers[:site].config; the stub provides environments
#             [{"page" => {}}] and a registers site whose config is {} —
#             every config key then falls through to the plugin's defaults)
#             and writes filter.toc_generate(input) to
#             <fixtures-dir>/<case>.expected.html. Consumed by Task 3.
#
# Reading policy (deviation of record, user decision 2026-12-11 "Option B"):
# case files are authored as VALID UTF-8 and are passed to the oracle
# expression unmodified (binread + UTF-8 tag). No scrubbing is performed and
# no invalid-UTF-8 case exists: probing showed libxml2 2.13.9 does NOT emit
# U+FFFD for invalid input bytes (broken sequences pass through raw,
# codepoint-invalid sequences are dropped), so that rule was removed from the
# case list rather than papered over here. Invalid numeric character
# references (&#xD800; &#xFFFE; &#x110000; &#0;) cover the drop behavior that
# IS reproducible, and &#xFFFD; covers the character's passthrough.
#
# Zero authored cases: writes nothing and creates no directory (the caller,
# capture.sh, wipes the stale fixture dir and keeps it absent).
#
# Determinism: no timestamps, no scratch/host paths, no randomness enter the
# fixture bytes; files are processed in sorted order so runs are reproducible.

require "nokogiri"

module Jekyll # empty shell at file scope; reopened by the loaded tocGenerator.rb
end

module F2bOracle
  ROOT = File.expand_path("../..", __dir__) # server/hgnc

  module_function

  # The Nokogiri oracle: the exact final expression of tocGenerator.rb.
  def nokogiri_expected(input)
    Nokogiri::HTML(input).css("body").children.to_xhtml(indent: 3, indent_text: " ")
  end

  # Builds the tocGenerator filter from the UNMODIFIED app/_plugins/tocGenerator.rb
  # under a stub Liquid context. The plugin registers itself as a Liquid filter
  # (Liquid::Template.register_filter — liquid 4.0.4, the Jekyll of record's
  # version) and reads only @context.environments and @context.registers, both
  # stubbed with exactly the shapes it reads.
  def toc_generator_filter
    require "liquid"
    load File.join(ROOT, "app", "_plugins", "tocGenerator.rb")

    stub_site = Object.new
    def stub_site.config = {} # every tocGenerator config read falls to its default

    site_registers = { site: stub_site }
    stub_context = Object.new
    stub_context.define_singleton_method(:environments) { [{ "page" => {} }] }
    stub_context.define_singleton_method(:registers) { site_registers }

    filter = Object.new
    filter.extend(Jekyll::TOCGenerator)
    filter.instance_variable_set(:@context, stub_context)
    filter
  end

  # Runs one suite: every <cases-dir>/*.in.html through +block+ and the
  # result into <fixtures-dir>/<case>.expected.html (UTF-8 bytes). Returns
  # the number of cases (0 = nothing written, dir stays absent).
  def run_suite(cases_dir, fixtures_dir, &block)
    abort "usage: ruby test/golden/oracle.rb <nokogiri|toc> <cases-dir> <fixtures-dir>" if cases_dir.nil? || fixtures_dir.nil?
    abort "oracle.rb: cases dir not found: #{cases_dir}" unless File.directory?(cases_dir)

    inputs = Dir.glob(File.join(cases_dir, "*.in.html")).sort
    return 0 if inputs.empty? # zero authored cases: nothing written, dir stays absent

    require "fileutils"
    FileUtils.mkdir_p(fixtures_dir)
    inputs.each do |input_path|
      # binread + UTF-8 tag: the authored inputs are valid UTF-8 (see the
      # reading-policy note above); no transcoding, no scrubbing.
      input = File.binread(input_path).force_encoding("UTF-8")
      output = yield(input)
      name = File.basename(input_path, ".in.html")
      File.binwrite(File.join(fixtures_dir, "#{name}.expected.html"), output)
    end
    inputs.length
  end
end

mode = ARGV[0]
case mode
when "nokogiri"
  n = F2bOracle.run_suite(ARGV[1], ARGV[2]) { |input| F2bOracle.nokogiri_expected(input) }
  puts "nokogiri cases: #{n} expected files written"
when "toc"
  filter = F2bOracle.toc_generator_filter
  n = F2bOracle.run_suite(ARGV[1], ARGV[2]) { |input| filter.toc_generate(input) }
  puts "toc cases: #{n} expected files written"
else
  abort "usage: ruby test/golden/oracle.rb <nokogiri|toc> <cases-dir> <fixtures-dir>"
end
