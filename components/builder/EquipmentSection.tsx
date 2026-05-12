'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Blade, Rubber } from '@/lib/types';
import { EquipmentCard } from './EquipmentCard';

type Equipment = Blade | Rubber;

interface EquipmentSectionProps {
  title: string;
  subtitle: string;
  icon: string;
  items: Equipment[];
  selectedId: string | null;
  disabledIds?: Map<string, string>;
  onSelect: (item: Equipment) => void;
}

export function EquipmentSection({
  title,
  subtitle,
  icon,
  items,
  selectedId,
  disabledIds = new Map(),
  onSelect,
}: EquipmentSectionProps) {
  const [search, setSearch] = useState('');

  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section aria-labelledby={`section-${title}`}>
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl" role="img" aria-hidden>
          {icon}
        </span>
        <div>
          <h2 id={`section-${title}`} className="font-bold text-white text-lg leading-tight">
            {title}
          </h2>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
        {selectedId && (
          <span className="ml-auto rounded-full bg-primary-500/20 px-2.5 py-0.5 text-xs font-medium text-primary-400 border border-primary-500/30">
            Selected
          </span>
        )}
      </div>

      <input
        type="search"
        placeholder={`Search ${title.toLowerCase()}...`}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label={`Search ${title}`}
        className="mb-3 w-full rounded-lg border border-gray-800 bg-gray-900 px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
      />

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.03, duration: 0.25 }}
            >
              <EquipmentCard
                item={item}
                isSelected={selectedId === item.id}
                isDisabled={disabledIds.has(item.id)}
                disabledReason={disabledIds.get(item.id)}
                onSelect={() => onSelect(item)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-gray-600">No equipment matches your search.</p>
      )}
    </section>
  );
}
