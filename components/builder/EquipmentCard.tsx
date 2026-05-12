'use client';

import { motion } from 'framer-motion';
import type { Blade, Rubber } from '@/lib/types';

type Equipment = Blade | Rubber;

interface EquipmentCardProps {
  item: Equipment;
  isSelected: boolean;
  isDisabled?: boolean;
  disabledReason?: string;
  onSelect: () => void;
}

function isRubber(item: Equipment): item is Rubber {
  return 'surface' in item;
}

export function EquipmentCard({
  item,
  isSelected,
  isDisabled = false,
  disabledReason,
  onSelect,
}: EquipmentCardProps) {
  const rubber = isRubber(item) ? item : null;

  return (
    <motion.button
      onClick={isDisabled ? undefined : onSelect}
      disabled={isDisabled}
      aria-pressed={isSelected}
      aria-label={`${isDisabled ? 'Incompatible: ' : ''}${item.name} by ${item.brand}`}
      title={isDisabled ? disabledReason : undefined}
      whileHover={isDisabled ? {} : { scale: 1.02 }}
      whileTap={isDisabled ? {} : { scale: 0.98 }}
      className={[
        'relative w-full rounded-xl border p-4 text-left transition-all duration-200',
        'focus-visible:ring-2 focus-visible:ring-primary-500',
        isSelected
          ? 'border-primary-500 bg-primary-500/10 shadow-lg shadow-primary-500/20'
          : isDisabled
          ? 'border-gray-800 bg-gray-900/30 opacity-40 cursor-not-allowed'
          : 'border-gray-800 bg-gray-900/60 hover:border-gray-600 hover:bg-gray-900 cursor-pointer',
      ].join(' ')}
    >
      {isSelected && (
        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-white text-xs font-bold">
          ✓
        </span>
      )}

      <div className="flex items-start gap-3">
        {/* Color indicator for rubbers */}
        {rubber && (
          <div
            className={`mt-0.5 h-4 w-4 flex-shrink-0 rounded-full border-2 ${
              rubber.color === 'red'
                ? 'bg-red-500 border-red-400'
                : 'bg-gray-900 border-gray-500'
            }`}
            aria-label={`${rubber.color} rubber`}
          />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-semibold text-white text-sm leading-tight">{item.name}</span>
            <span className="text-xs text-gray-500">{item.brand}</span>
          </div>

          <div className="mt-1 flex flex-wrap gap-1.5">
            <span className="rounded-md bg-gray-800 px-1.5 py-0.5 text-xs text-gray-400 capitalize">
              {item.type}
            </span>
            {rubber && (
              <span className="rounded-md bg-gray-800 px-1.5 py-0.5 text-xs text-gray-400 capitalize">
                {rubber.surface}
              </span>
            )}
            {'material' in item && (
              <span className="rounded-md bg-gray-800 px-1.5 py-0.5 text-xs text-gray-400 capitalize">
                {item.material}
              </span>
            )}
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1 text-center">
            {[
              { label: 'SPD', value: item.speed },
              { label: 'SPN', value: item.spin },
              { label: 'CTL', value: item.control },
            ].map(({ label, value }) => (
              <div key={label} className="rounded bg-gray-800/60 py-1">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-xs font-bold text-white">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-gray-500">{item.weight}g</span>
            <span className="text-sm font-bold text-primary-400">${item.price.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {isDisabled && disabledReason && (
        <p className="mt-2 text-xs text-red-400/80 border-t border-red-900/30 pt-2">
          ⚠ {disabledReason}
        </p>
      )}
    </motion.button>
  );
}
