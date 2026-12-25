import React, {useMemo, useState} from 'react';
import {AlertCircle, Check, Copy, Lock, Trash2} from 'lucide-react';
import {
  REGEX_FLAGS,
  REGEX_PRESETS,
  runRegexTest,
  SAMPLE_REGEX_PATTERN,
  SAMPLE_REGEX_TEXT,
  type RegexFlag,
  type RegexPreset,
} from './regexTesterUtils';

export function RegexTester() {
  const [pattern, setPattern] = useState(SAMPLE_REGEX_PATTERN);
  const [flags, setFlags] = useState<RegexFlag[]>(['g', 'i']);
  const [testText, setTestText] = useState(SAMPLE_REGEX_TEXT);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const result = useMemo(
    () => runRegexTest(pattern, flags, testText),
    [pattern, flags, testText],
  );

  const toggleFlag = (flag: RegexFlag) => {
    setFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag],
    );
  };

  const applyPreset = (preset: RegexPreset) => {
    setPattern(preset.pattern);
    setFlags([...preset.flags]);
    setTestText(preset.sample);
  };

  const handleClear = () => {
    setPattern('');
    setTestText('');
    setCopiedId(null);
  };

  const copyText = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        setCopiedId(id);
        setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
      } catch {
        setCopiedId(null);
      }
    }
  };

  const allMatchesText = useMemo(
    () => result.matches.map((m) => m.text).join('\n'),
    [result.matches],
  );

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        {/* Pattern Input Section */}
        <div className="border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="rt-pattern"
              className="text-sm font-medium text-[#1F2937]"
            >
              Regular Expression
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copyText(`/${pattern}/${flags.join('')}`, 'pattern')}
                disabled={!pattern}
                className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {copiedId === 'pattern' ? (
                  <>
                    <Check size={13} aria-hidden="true" className="text-[#166534]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy Regex</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={!pattern && !testText}
                className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex items-center rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 focus-within:border-[#14532D] focus-within:ring-2 focus-within:ring-[#166534]/15">
            <span aria-hidden="true" className="select-none font-mono text-sm text-[#9CA3AF]">
              /
            </span>
            <input
              id="rt-pattern"
              type="text"
              value={pattern}
              onChange={(event) => setPattern(event.target.value)}
              placeholder="Enter regex pattern..."
              spellCheck={false}
              className="w-full border-0 bg-transparent px-2 font-mono text-[14.5px] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none"
            />
            <span aria-hidden="true" className="shrink-0 select-none font-mono text-sm font-medium text-[#14532D]">
              /{flags.join('')}
            </span>
          </div>

          {/* Flags & Quick Presets */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#6B7280]">Flags:</span>
              {REGEX_FLAGS.map((flag) => {
                const active = flags.includes(flag.id);
                return (
                  <button
                    key={flag.id}
                    type="button"
                    aria-pressed={active}
                    title={flag.hint}
                    onClick={() => toggleFlag(flag.id)}
                    className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                      active
                        ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                        : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
                    }`}
                  >
                    {active && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
                    <span>
                      {flag.label} ({flag.id === 'g' ? 'global' : flag.id === 'i' ? 'case' : 'multiline'})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#6B7280]">Examples:</span>
              {REGEX_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="vt-transition rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#4B5563] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Invalid Regex Error */}
        {!result.valid && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border-b border-[#FECACA] bg-[#FEF2F2] px-5 py-3 text-xs font-medium text-[#991B1B] sm:px-7"
          >
            <AlertCircle size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span className="font-mono">{result.error}</span>
          </div>
        )}

        {/* Test String Input */}
        <div className="p-5 sm:p-7">
          <label
            htmlFor="rt-test-text"
            className="block text-sm font-medium text-[#1F2937]"
          >
            Test String
          </label>
          <textarea
            id="rt-test-text"
            value={testText}
            onChange={(event) => setTestText(event.target.value)}
            placeholder="Type or paste sample text here to test your regex..."
            spellCheck={false}
            rows={5}
            className="vt-transition mt-2 block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white p-4 font-mono text-[14px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
          />
        </div>

        {/* Live Highlighted Preview */}
        <div className="border-t border-[#E5E7EB] bg-[#F9FAFB]/60 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-[22px] font-medium text-[#14532D]">
                Live Matches
              </h2>
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-medium tabular-nums text-[#14532D]">
                {result.matches.length} {result.matches.length === 1 ? 'match' : 'matches'}
                {result.truncated ? '+' : ''}
              </span>
            </div>

            {result.matches.length > 0 && (
              <button
                type="button"
                onClick={() => copyText(allMatchesText, 'matches')}
                className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-1 text-xs font-medium text-white hover:bg-[#166534]"
              >
                {copiedId === 'matches' ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied Matches</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy Matches</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="mt-3 max-h-[320px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-white p-4 font-mono text-[14px] leading-[1.75] text-[#1F2937]">
            {testText ? (
              result.segments.map((seg, idx) =>
                seg.isMatch ? (
                  <mark
                    key={idx}
                    className="rounded bg-[#DCFCE7] px-1 text-[#14532D]"
                  >
                    {seg.text}
                  </mark>
                ) : (
                  <React.Fragment key={idx}>{seg.text}</React.Fragment>
                ),
              )
            ) : (
              <span className="text-[#9CA3AF]">
                Highlighted matches will appear here...
              </span>
            )}
          </div>

          {/* Match List */}
          {result.matches.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {result.matches.map((m, idx) => (
                <div
                  key={`${m.index}-${idx}`}
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-1 font-mono text-xs text-[#14532D]"
                >
                  <span className="text-[#6B7280]">#{idx + 1}</span>
                  <span className="font-medium">{m.text || '(empty)'}</span>
                  <span className="text-[11px] text-[#6B7280]">@{m.index}</span>
                  {m.groups.length > 0 && (
                    <span className="text-[11px] text-[#166534]">
                      [{m.groups.join(', ')}]
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Tested locally in your browser using JavaScript RegExp</span>
          </div>
        </div>
      </div>
    </div>
  );
}