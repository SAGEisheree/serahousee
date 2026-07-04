import Image from "next/image";
import Link from "next/link";
import SearchHero from "./components/SearchHero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F9F9F8] flex flex-col font-sans relative overflow-x-hidden selection:bg-yellow-250">

      {/* Top Header Block matching Ditto Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link href="/" className="text-3xl font-black tracking-tighter text-black select-none">
            SERAHOUSE<span className="text-black font-black">.</span>
          </Link>
        </div>

        {/* Global Navigation Menu Links */}
        <nav className="hidden md:flex items-center space-x-8 text-[14px] font-semibold text-neutral-600">
          <Link href="#" className="hover:text-black flex items-center space-x-1 transition-colors">
            <span>Product</span>
            <span className="text-[10px] text-neutral-400">▼</span>
          </Link>
          <Link href="#" className="hover:text-black flex items-center space-x-1 transition-colors">
            <span>Solutions</span>
            <span className="text-[10px] text-neutral-400">▼</span>
          </Link>
          <Link href="#" className="hover:text-black flex items-center space-x-1 transition-colors">
            <span>Resources</span>
            <span className="text-[10px] text-neutral-400">▼</span>
          </Link>
          <Link href="#" className="hover:text-black transition-colors">
            Enterprise
          </Link>
          <Link href="#" className="hover:text-black transition-colors">
            Pricing
          </Link>
        </nav>

        {/* Action Button Group */}
        <div className="flex items-center space-x-4">
          <Link
            href="/dashboard"
            className="text-[14px] font-bold text-black hover:underline hidden sm:inline-block"
          >
            Dashboard
          </Link>
          <Link
            href="/list"
            className="bg-black hover:bg-neutral-800 text-white font-bold text-[14px] px-5 py-2.5 rounded-full border border-black transition-all active:scale-95 leading-none"
          >
            List service
          </Link>
        </div>
      </header>

      {/* Hero Header Area */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-16 pb-12 flex flex-col items-center justify-center text-center">
        {/* Small floating tag like 'Assign to Dev Caston' */}


        {/* Hero Title Container */}
        <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] leading-[1.08] font-black tracking-tight text-black max-w-5xl mb-6 text-center select-none">
          The global marketplace for{" "}
          <span className="yellow-highlight px-4 inline-block transform -rotate-1 origin-center py-1 mt-2 text-black shadow-sm leading-none border border-black/5">
            wholesale trade
          </span>
        </h1>

        {/* Subhead text */}
        <p className="text-neutral-500 text-lg md:text-xl max-w-3xl mb-10 leading-relaxed font-medium">
          Structured context behind every seller — so that it's accurate, consistent, and on-brand by default.
        </p>

        {/* Under Hero CTA pill buttons */}

      </section>

      {/* Styled categories horizontal lists */}
      <section className="w-full max-w-7xl mx-auto px-6 py-6 border-t border-b border-dashed border-neutral-300 bg-neutral-50/50 mb-12">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs font-black tracking-wider text-neutral-400 uppercase mr-3">Categories for you:</span>
          {['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Beauty', 'Fresh Produce', 'Gourmet'].map((cat) => (
            <Link
              key={cat}
              href="#"
              className="text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-full px-4 py-1.5 hover:border-black transition-all"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Welcome Banner Banner container */}
      <section className="w-full max-w-7xl mx-auto px-6 mb-12">
        <div className="bg-white rounded-3xl p-8 ditto-border ditto-shadow flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black text-black tracking-tight mb-2">Welcome to Serahouse</h2>
            <p className="text-neutral-500 font-medium">Your marketplace directory managed and curated by autonomous AI search agents.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-extrabold text-neutral-700">
            <span className="bg-neutral-100 ditto-border rounded-full px-4 py-2 flex items-center space-x-1.5">
              <span>🎯</span>
              <span>Request for Quotation</span>
            </span>
            <span className="bg-neutral-100 ditto-border rounded-full px-4 py-2 flex items-center space-x-1.5">
              <span>⭐</span>
              <span>Top Ranking</span>
            </span>
            <span className="bg-neutral-100 ditto-border rounded-full px-4 py-2 flex items-center space-x-1.5">
              <span>⚡</span>
              <span>Fast Customization</span>
            </span>
          </div>
        </div>
      </section>

      {/* Search and Marketplace Listings Section */}
      <main id="sellers" className="flex-1 pb-24">
        <SearchHero />
      </main>

      {/* Retro-modern stylized layout footer */}
      <footer className="bg-neutral-100 border-t border-neutral-200 mt-auto py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-medium gap-4">
          <div className="flex items-center space-x-1 font-black text-black text-sm">
            <span>SERAHOUSE</span>
            <span className="text-black">.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-black">Buyer Central</a>
            <a href="#" className="hover:text-black">Help Center</a>
            <a href="#" className="hover:text-black">Terms & Privacy</a>
          </div>
          <div>
            <span>© 2026 Serahouse Inc. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Customer service popup widgets matching Ditto floating card exactly */}
      <div className="fixed bottom-6 left-6 z-50 flex items-end space-x-4">
        {/* Chat badge launcher circle */}


        {/* Floating welcome card widget */}

      </div>

    </div>
  );
}
