import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold text-sm group-hover:bg-primary-500 transition-colors">
            HS
          </div>
          <div>
            <span className="font-bold text-white tracking-tight">High-Spin</span>
            <span className="ml-1.5 text-xs text-gray-400 hidden sm:inline">Pro-Kit Configurator</span>
          </div>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/builder"
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            Builder
          </Link>
          <Link
            href="/builder"
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500 transition-colors focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            Build Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
