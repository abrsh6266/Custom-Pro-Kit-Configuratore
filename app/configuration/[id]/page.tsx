'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { StatsPanel } from '@/components/stats/StatsPanel';
import type { SavedConfiguration, Blade, Rubber, PerformanceStats } from '@/lib/types';
import bladesData from '@/data/blades.json';
import rubbersData from '@/data/rubbers.json';

const blades = bladesData as Blade[];
const rubbers = rubbersData as Rubber[];

async function fetchConfiguration(slug: string): Promise<SavedConfiguration> {
  const res = await fetch(`/api/configurations/${slug}`);
  if (!res.ok) throw new Error('Configuration not found');
  const json = await res.json();
  return json.data;
}

export default function ConfigurationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const { data: config, isLoading, error } = useQuery({
    queryKey: ['configuration', id],
    queryFn: () => fetchConfiguration(id),
  });

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-800 rounded w-1/2 mx-auto" />
              <div className="h-4 bg-gray-800 rounded w-1/3 mx-auto" />
            </div>
          </div>
        </main>
      </>
    );
  }

  if (error || !config) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
            <h1 className="text-3xl font-bold text-white">Configuration Not Found</h1>
            <p className="text-gray-400">The build you're looking for doesn't exist.</p>
            <Link
              href="/builder"
              className="inline-block rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-500 transition-colors"
            >
              Create New Build
            </Link>
          </div>
        </main>
      </>
    );
  }

  const blade = blades.find((b) => b.id === config.bladeId);
  const forehandRubber = rubbers.find((r) => r.id === config.forehandRubberId);
  const backhandRubber = rubbers.find((r) => r.id === config.backhandRubberId);

  const stats: PerformanceStats = {
    speed: config.speed,
    spin: config.spin,
    control: config.control,
    totalWeight: config.totalWeight,
    balance: config.balance as PerformanceStats['balance'],
  };

  const totalPrice = (blade?.price ?? 0) + (forehandRubber?.price ?? 0) + (backhandRubber?.price ?? 0);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center space-y-2">
            <h1 className="text-3xl font-extrabold text-white">
              {config.name || 'Custom Build'}
            </h1>
            <p className="text-sm text-gray-500">
              Created {new Date(config.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Equipment details */}
            <div className="lg:col-span-2 space-y-4">
              {blade && (
                <div className="rounded-xl glass p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                    Blade
                  </h2>
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{blade.name}</h3>
                      <p className="text-sm text-gray-400">{blade.brand}</p>
                      <p className="mt-2 text-sm text-gray-500">{blade.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {blade.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-gray-800 px-2 py-1 text-xs text-gray-400 capitalize"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="text-lg font-bold text-primary-400">${blade.price.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {forehandRubber && (
                <div className="rounded-xl glass p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                    Forehand Rubber (Red)
                  </h2>
                  <div className="flex items-start gap-4">
                    <div className="h-6 w-6 flex-shrink-0 rounded-full bg-red-500 border-2 border-red-400" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{forehandRubber.name}</h3>
                      <p className="text-sm text-gray-400">{forehandRubber.brand}</p>
                      <p className="mt-2 text-sm text-gray-500">{forehandRubber.description}</p>
                    </div>
                    <span className="text-lg font-bold text-primary-400">${forehandRubber.price.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {backhandRubber && (
                <div className="rounded-xl glass p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                    Backhand Rubber (Black)
                  </h2>
                  <div className="flex items-start gap-4">
                    <div className="h-6 w-6 flex-shrink-0 rounded-full bg-gray-900 border-2 border-gray-500" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{backhandRubber.name}</h3>
                      <p className="text-sm text-gray-400">{backhandRubber.brand}</p>
                      <p className="mt-2 text-sm text-gray-500">{backhandRubber.description}</p>
                    </div>
                    <span className="text-lg font-bold text-primary-400">${backhandRubber.price.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Stats and actions */}
            <div className="lg:col-span-1 space-y-4">
              <StatsPanel stats={stats} />

              <div className="rounded-xl glass p-5 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                  Total Price
                </h3>
                <p className="text-3xl font-bold text-primary-400">${totalPrice.toFixed(2)}</p>
              </div>

              <Link
                href="/builder"
                className="block w-full rounded-lg bg-primary-600 py-3 text-center text-sm font-semibold text-white hover:bg-primary-500 transition-colors focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                Create Your Own Build
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
