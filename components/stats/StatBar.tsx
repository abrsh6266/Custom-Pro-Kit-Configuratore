'use client';

import { motion } from 'framer-motion';

interface StatBarProps {
  label: string;
  value: number;
  max?: number;
  color?: string;
}

export function StatBar({ label, value, max = 100, color = 'bg-primary-500' }: StatBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400 font-medium">{label}</span>
        <span className="font-bold text-white tabular-nums">{value}</span>
      </div>
      <div className="stat-bar">
        <motion.div
          className={`stat-bar-fill ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
