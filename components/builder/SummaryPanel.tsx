'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import type { Blade, Rubber, PerformanceStats, ValidationError } from '@/lib/types';
import { StatsPanel } from '@/components/stats/StatsPanel';

interface SummaryPanelProps {
  blade: Blade | null;
  forehandRubber: Rubber | null;
  backhandRubber: Rubber | null;
  stats: PerformanceStats | null;
  validationErrors: ValidationError[];
  configName: string;
  isSaving: boolean;
  savedSlug: string | null;
  onSave: () => void;
  onNameChange: (name: string) => void;
  onReset: () => void;
}

function PriceRow({ label, price }: { label: string; price: number }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-400">{label}</span>
      <span className="text-white font-medium">${price.toFixed(2)}</span>
    </div>
  );
}

function SelectionRow({ label, item }: { label: string; item: { name: string; brand: string } | null }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-gray-500 w-8 flex-shrink-0">{label}</span>
      {item ? (
        <div className="text-right min-w-0">
          <p className="text-sm font-medium text-white truncate">{item.name}</p>
          <p className="text-xs text-gray-500">{item.brand}</p>
        </div>
      ) : (
        <span className="text-xs text-gray-700 italic">Not selected</span>
      )}
    </div>
  );
}

export function SummaryPanel({
  blade,
  forehandRubber,
  backhandRubber,
  stats,
  validationErrors,
  configName,
  isSaving,
  savedSlug,
  onSave,
  onNameChange,
  onReset,
}: SummaryPanelProps) {
  const [copied, setCopied] = useState(false);
  const isComplete = blade && forehandRubber && backhandRubber;
  const hasErrors = validationErrors.length > 0;
  const totalPrice = (blade?.price ?? 0) + (forehandRubber?.price ?? 0) + (backhandRubber?.price ?? 0);

  const shareUrl = savedSlug
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}/configuration/${savedSlug}`
    : null;

  const handleCopy = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="space-y-4" aria-label="Build summary">
      {/* Selections */}
      <div className="rounded-xl glass p-5 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
          Your Build
        </h3>
        <SelectionRow label="BLD" item={blade} />
        <SelectionRow label="FH" item={forehandRubber} />
        <SelectionRow label="BH" item={backhandRubber} />
      </div>

      {/* Stats */}
      <StatsPanel stats={stats} />

      {/* Validation errors */}
      <AnimatePresence>
        {hasErrors && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl border border-red-900/50 bg-red-950/30 p-4 space-y-2"
            role="alert"
            aria-live="polite"
          >
            <p className="text-xs font-semibold text-red-400 uppercase tracking-wide">
              Compatibility Issues
            </p>
            {validationErrors.map((err) => (
              <p key={err.code} className="text-xs text-red-300">
                • {err.message}
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Price */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl glass p-5 space-y-2"
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
            Pricing
          </h3>
          <PriceRow label="Blade" price={blade!.price} />
          <PriceRow label="FH Rubber" price={forehandRubber!.price} />
          <PriceRow label="BH Rubber" price={backhandRubber!.price} />
          <div className="border-t border-white/10 pt-2 flex justify-between">
            <span className="font-semibold text-white">Total</span>
            <span className="font-bold text-primary-400 text-lg">${totalPrice.toFixed(2)}</span>
          </div>
        </motion.div>
      )}

      {/* Save */}
      <div className="rounded-xl glass p-5 space-y-3">
        <input
          type="text"
          placeholder="Name your build (optional)"
          value={configName}
          onChange={(e) => onNameChange(e.target.value)}
          maxLength={60}
          aria-label="Configuration name"
          className="w-full rounded-lg border border-gray-800 bg-gray-900 px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />

        <button
          onClick={onSave}
          disabled={!isComplete || hasErrors || isSaving}
          aria-disabled={!isComplete || hasErrors || isSaving}
          className="w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-500 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          {isSaving ? 'Saving…' : 'Save & Share Build'}
        </button>

        <AnimatePresence>
          {savedSlug && shareUrl && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <p className="text-xs text-emerald-400 font-medium text-center">
                ✓ Build saved successfully!
              </p>
              <div className="flex gap-2">
                <Link
                  href={`/configuration/${savedSlug}`}
                  className="flex-1 rounded-lg border border-gray-700 py-2 text-center text-xs text-gray-300 hover:border-gray-500 hover:text-white transition-colors"
                >
                  View Build
                </Link>
                <button
                  onClick={handleCopy}
                  className="flex-1 rounded-lg border border-gray-700 py-2 text-xs text-gray-300 hover:border-gray-500 hover:text-white transition-colors"
                >
                  {copied ? '✓ Copied!' : 'Copy Link'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isComplete && (
          <button
            onClick={onReset}
            className="w-full text-xs text-gray-600 hover:text-gray-400 transition-colors py-1"
          >
            Reset build
          </button>
        )}
      </div>
    </aside>
  );
}
