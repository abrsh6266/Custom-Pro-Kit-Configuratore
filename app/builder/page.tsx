'use client';

import { useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { EquipmentSection } from '@/components/builder/EquipmentSection';
import { SummaryPanel } from '@/components/builder/SummaryPanel';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { Blade, Rubber } from '@/lib/types';
import bladesData from '@/data/blades.json';
import rubbersData from '@/data/rubbers.json';

const blades = bladesData as Blade[];
const rubbers = rubbersData as Rubber[];

export default function BuilderPage() {
  const {
    blade,
    forehandRubber,
    backhandRubber,
    stats,
    validationErrors,
    configName,
    isSaving,
    savedSlug,
    setBlade,
    setForehandRubber,
    setBackhandRubber,
    setConfigName,
    reset,
    saveConfiguration,
  } = useBuilderStore();

  const redRubbers = useMemo(() => rubbers.filter((r) => r.color === 'red'), []);
  const blackRubbers = useMemo(() => rubbers.filter((r) => r.color === 'black'), []);

  // Compute disabled rubbers based on blade compatibility
  const disabledForehandIds = useMemo(() => {
    const map = new Map<string, string>();
    if (!blade) return map;
    redRubbers.forEach((r) => {
      if (!r.compatibleBlades.includes(blade.type)) {
        map.set(r.id, `Not compatible with ${blade.type} blades.`);
      }
    });
    return map;
  }, [blade, redRubbers]);

  const disabledBackhandIds = useMemo(() => {
    const map = new Map<string, string>();
    if (!blade) return map;
    blackRubbers.forEach((r) => {
      if (!r.compatibleBlades.includes(blade.type)) {
        map.set(r.id, `Not compatible with ${blade.type} blades.`);
      }
    });
    return map;
  }, [blade, blackRubbers]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">
              Pro-Kit Configurator
            </h1>
            <p className="mt-2 text-gray-400">
              Select blade and rubbers to build your custom paddle
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Main builder area */}
            <div className="space-y-8 lg:col-span-2">
              <EquipmentSection
                title="Blade"
                subtitle="Select your blade foundation"
                icon="🏓"
                items={blades}
                selectedId={blade?.id ?? null}
                onSelect={(item) => setBlade(item as Blade)}
              />

              <EquipmentSection
                title="Forehand Rubber (Red)"
                subtitle="Select red rubber for forehand side"
                icon="🔴"
                items={redRubbers}
                selectedId={forehandRubber?.id ?? null}
                disabledIds={disabledForehandIds}
                onSelect={(item) => setForehandRubber(item as Rubber)}
              />

              <EquipmentSection
                title="Backhand Rubber (Black)"
                subtitle="Select black rubber for backhand side"
                icon="⚫"
                items={blackRubbers}
                selectedId={backhandRubber?.id ?? null}
                disabledIds={disabledBackhandIds}
                onSelect={(item) => setBackhandRubber(item as Rubber)}
              />
            </div>

            {/* Sticky summary panel */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <SummaryPanel
                  blade={blade}
                  forehandRubber={forehandRubber}
                  backhandRubber={backhandRubber}
                  stats={stats}
                  validationErrors={validationErrors}
                  configName={configName}
                  isSaving={isSaving}
                  savedSlug={savedSlug}
                  onSave={saveConfiguration}
                  onNameChange={setConfigName}
                  onReset={reset}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
