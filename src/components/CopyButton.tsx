import { useEffect, useState } from 'react';
import { Icon } from './Icons';

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [result, setResult] = useState<'copied' | 'manual' | null>(null);

  useEffect(() => {
    if (result !== 'copied') return;
    const timeout = window.setTimeout(() => setResult(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult('copied');
    } catch {
      setResult('manual');
    }
  }

  return (
    <div className="copy-control">
      <button className="text-link" onClick={copy} aria-live="polite">
        <Icon name={result === 'copied' ? 'check' : 'copy'} />
        {result === 'copied' ? 'Copied' : label}
      </button>
      {result === 'manual' && (
        <input aria-label="Select and copy" readOnly value={value} autoFocus onFocus={e => e.currentTarget.select()} />
      )}
    </div>
  );
}
