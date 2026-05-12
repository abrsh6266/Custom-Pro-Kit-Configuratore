'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { PerformanceStats } from '@/lib/types';
import { StatBar } from './StatBar';

interface StatsPanelProps {
  stats: PerformanceStats | null;
}

const BALANCE_LABELS: Record<string, string> = {
  'blade-heavy': 'Blade Heavy',
  balanced: 'Balanced',
  'handle-heavy': 'Handle Heavy',
};

const BALANCE_COLORS: Record<string, string> = {
  'blade-heavy': 'text-orange-400',
  balanced: 'text-emerald-400',
  'handle-heavy': 'text-blue-400',
};

export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <div className="rounded-xl glass p-5 space-y-4">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
        Performance Metrics
      </h3>

      <AnimatePresence mode="wait">
        {stats ? (
          <motion.div
            key="stats"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            <StatBar label="Speed" value={stats.speed} color="bg-orange-500" />
            <StatBar label="Spin" value={stats.spin} color="bg-primary-500" />
            <StatBar label="Control" value={stats.control} color="bg-emerald-500" />

            <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white/5 p-3 text-center">
                <p className="text-xs text-gray-400 mb-1">Total Weight</p>
                <p className="text-lg font-bold text-white">{stats.totalWeight}g</p>
              </div>
              <div className="rounded-lg bg-white/5 p-3 text-center">
                <p className="text-xs text-gray-400 mb-1">Balance</p>
                <p className={`text-sm font-bold ${BALANCE_COLORS[stats.balance] ?? 'text-white'}`}>
                  {BALANCE_LABELS[stats.balance] ?? stats.balance}
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {['Speed', 'Spin', 'Control'].map((label) => (
              <div key={label} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="text-gray-600">—</span>
                </div>
                <div className="stat-bar">
                  <div className="h-full w-0 rounded-full bg-gray-700" />
                </div>
              </div>
            ))}
            <p className="text-center text-xs text-gray-600 pt-2">
              Select all equipment to see stats
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
