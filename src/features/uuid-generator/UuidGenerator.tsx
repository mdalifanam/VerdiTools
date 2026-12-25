import {useMemo, useState} from 'react';
import {Check, Copy, Download, Lock, RefreshCw} from 'lucide-react';
import {
  formatUuid,
  generateUuidBatch,
  UUID_QUANTITY_OPTIONS,
} from './uuidGeneratorUtils';

export function UuidGenerator() {
  const [count, setCount] = useState<number>(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [rawUuids, setRawUuids] = useState<string[]>(() => generateUuidBatch(5));
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);

  const formattedUuids = useMemo(
    () => rawUuids.map((id) => formatUuid(id, {uppercase, hyphens})),
    [rawUuids, uppercase, hyphens],
  );

  const handleGenerate = (nextCount = count) => {
    setRawUuids(generateUuidBatch(nextCount));
    setCopiedKey(null);
  };

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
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
        setCopiedKey(key);
        setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
      } catch {
        setCopiedKey(null);
      }
    }
  };

  const handleDownload = () => {
    const blob = new Blob([formattedUuids.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-uuids.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
      {/* Controls Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#6B7280]">Quantity:</span>
          {UUID_QUANTITY_OPTIONS.map((qty) => {
            const active = count === qty;
            return (
              <button
                key={qty}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCount(qty);
                  handleGenerate(qty);
                }}
                className={`vt-transition min-h-8 rounded-lg border px-3 py-1 text-xs font-medium tabular-nums ${
                  active
                    ? 'border-[#14532D] bg-[#14532D] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]'
                }`}
              >
                {qty}
              </button>
            );
          })}

          <span aria-hidden="true" className="mx-1 hidden text-[#D1D5DB] sm:inline">
            |
          </span>

          <button
            type="button"
            aria-pressed={uppercase}
            onClick={() => setUppercase((v) => !v)}
            className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              uppercase
                ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
            }`}
          >
            {uppercase && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
            <span>UPPERCASE</span>
          </button>

          <button
            type="button"
            aria-pressed={hyphens}
            onClick={() => setHyphens((v) => !v)}
            className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              hyphens
                ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
            }`}
          >
            {hyphens && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
            <span>Hyphens</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleGenerate(count)}
          className="vt-transition inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-5 py-2 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <RefreshCw size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Generate New</span>
        </button>
      </div>

      {/* UUID List */}
      <div className="max-h-[460px] divide-y divide-[#E5E7EB] overflow-y-auto px-5 py-1 sm:px-7">
        {formattedUuids.map((id, idx) => {
          const itemKey = `item-${idx}`;
          const isCopied = copiedKey === itemKey;
          return (
            <div
              key={`${idx}-${id}`}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <code className="min-w-0 break-all font-mono text-[14.5px] text-[#1F2937]">
                {id}
              </code>
              <button
                type="button"
                onClick={() => copyText(id, itemKey)}
                className="vt-transition inline-flex min-h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                {isCopied ? (
                  <>
                    <Check size={13} aria-hidden="true" className="text-[#166534]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Footer Bar */}
      <div className="flex flex-col gap-3 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Generated locally using Web Crypto API (UUID v4)</span>
          </span>
          <span aria-hidden="true" className="text-[#D1D5DB]">
            ·
          </span>
          <span className="tabular-nums text-[#374151]">
            {formattedUuids.length} {formattedUuids.length === 1 ? 'UUID' : 'UUIDs'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText(formattedUuids.join('\n'), 'all')}
            className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534]"
          >
            {copiedKey === 'all' ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>All Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>Copy All</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
          >
            {downloadDone ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <Download size={14} aria-hidden="true" />
                <span>Download TXT</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}