import Link from 'next/link';
import { Header } from '@/components/layout/Header';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Build Your
                <span className="block bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                  Pro-Kit Paddle
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-gray-400 sm:text-xl">
                Configure professional table tennis equipment with real-time performance analytics.
                Validate compatibility. Save and share your builds.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/builder"
                className="rounded-xl bg-primary-600 px-8 py-4 text-lg font-semibold text-white hover:bg-primary-500 transition-all shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                Start Building
              </Link>
              <a
                href="#features"
                className="rounded-xl border border-gray-700 px-8 py-4 text-lg font-semibold text-gray-300 hover:border-gray-500 hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-gray-500"
              >
                Learn More
              </a>
            </div>

            <div id="features" className="grid grid-cols-1 gap-6 pt-16 sm:grid-cols-3">
              {[
                {
                  icon: '⚡',
                  title: 'Real-Time Stats',
                  desc: 'See speed, spin, control, weight, and balance update instantly as you build.',
                },
                {
                  icon: '🔒',
                  title: 'Smart Validation',
                  desc: 'Automatic compatibility checks prevent invalid equipment combinations.',
                },
                {
                  icon: '🔗',
                  title: 'Save & Share',
                  desc: 'Generate unique links to save and share your custom paddle configurations.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl glass p-6 text-center space-y-3 hover:bg-white/10 transition-colors"
                >
                  <div className="text-4xl" role="img" aria-hidden>
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-white text-lg">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
