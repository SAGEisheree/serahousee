"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ListPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState(0);
  const [capacity, setCapacity] = useState(0);
  const [images, setImages] = useState("");
  const [passcode, setPasscode] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const body = { name, description, stock, capacity, images, passcode, contactName, contactEmail, contactPhone };
    const res = await fetch("/api/sellers", { method: "POST", body: JSON.stringify(body) });
    const data = await res.json();
    setLoading(false);
    if (data && data.slug) router.push(`/p/${data.slug}`);
  }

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
          <Link href="/" className="hover:text-black flex items-center space-x-1 transition-colors">
            <span>Browse Sellers</span>
          </Link>
          <Link href="/dashboard" className="hover:text-black flex items-center space-x-1 transition-colors">
            <span>Seller Dashboard</span>
          </Link>
        </nav>

        {/* Action Button Group */}
        <div className="flex items-center space-x-4">
          <Link
            href="/"
            className="text-[14px] font-bold text-black hover:underline hidden sm:inline-block"
          >
            Back to Directory
          </Link>
          <Link
            href="/list"
            className="bg-black hover:bg-neutral-800 text-white font-bold text-[14px] px-5 py-2.5 rounded-full border border-black transition-all active:scale-95 leading-none"
          >
            List service
          </Link>
        </div>
      </header>

      {/* Main Content Area - Split Layout */}
      <main className="flex-1 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Sticky Illustration & Benefit Panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-6 select-none">
              <div className="bg-[#FEDC00] rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 rounded-full blur-2xl -mr-20 -mt-20"></div>

                <span className="bg-black text-[#FEDC00] border border-black text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase">
                  DIRECTORY ENROLLMENT
                </span>

                <h1 className="text-3xl md:text-4xl font-extrabold text-black tracking-tight mt-4 leading-tight">
                  List your business & track availability.
                </h1>
                <p className="text-black/85 font-semibold text-sm mt-3 leading-relaxed">
                  Join hundreds of sellers who publish their live capacity, stock, and contact listings on Serahouse.
                </p>

                <div className="mt-8 space-y-4 text-xs font-black text-black">
                  <div className="flex items-center space-x-3 bg-white/40 border border-black/10 rounded-2xl p-4">
                    <span className="text-xl">🚀</span>
                    <div>
                      <span className="block font-black uppercase text-[10px] tracking-wider text-black">Instant exposure</span>
                      <span className="font-semibold text-[11px] text-neutral-800">Your profile lands on the homepage search list instantly.</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 bg-white/40 border border-black/10 rounded-2xl p-4">
                    <span className="text-xl">⚡</span>
                    <div>
                      <span className="block font-black uppercase text-[10px] tracking-wider text-black">Realtime Analytics</span>
                      <span className="font-semibold text-[11px] text-neutral-800">Track stock counts & realtime active capacities smoothly.</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 bg-white/40 border border-black/10 rounded-2xl p-4">
                    <span className="text-xl">🔒</span>
                    <div>
                      <span className="block font-black uppercase text-[10px] tracking-wider text-black">Listing Security</span>
                      <span className="font-semibold text-[11px] text-neutral-800">Set a listing passcode to prevent unauthorized edits.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl border-2 border-black p-6 shadow-[2px_2px_0px_0px_#000] text-center">
                <span className="text-neutral-500 font-bold text-xs">Need help getting set up?</span>
                <a href="#" className="text-black font-black hover:underline text-xs block mt-1">Read our Seller Manual & Guidelines →</a>
              </div>
            </div>

            {/* Right Form Panel */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">

              {/* Box 1: Core Details */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] space-y-6">
                <div className="border-b pb-4 select-none">
                  <h2 className="text-lg font-black uppercase tracking-wider text-black">1. Service Description</h2>
                  <p className="text-xs font-semibold text-neutral-400">Tell buyers what makes your service premium</p>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 select-none">
                    Service Name
                  </label>
                  <input
                    value={name}
                    required
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                    placeholder="e.g. Premium Sound Labs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 select-none">
                    Description
                  </label>
                  <textarea
                    value={description}
                    required
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] h-32 resize-none"
                    placeholder="Describe your service, experience, terms, etc."
                  />
                </div>
              </div>

              {/* Box 2: Inventory & Realtime Data */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] space-y-6">
                <div className="border-b pb-4 select-none">
                  <h2 className="text-lg font-black uppercase tracking-wider text-black">2. Capacity & Stock</h2>
                  <p className="text-xs font-semibold text-neutral-400">Specify listing inventory levels</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 select-none">
                      Initial Stock level
                    </label>
                    <input
                      type="number"
                      value={stock}
                      onChange={(e) => setStock(Number(e.target.value))}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 select-none">
                      Operational Capacity
                    </label>
                    <input
                      type="number"
                      value={capacity}
                      onChange={(e) => setCapacity(Number(e.target.value))}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>

              {/* Box 3: Media & Authentication Security */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] space-y-6">
                <div className="border-b pb-4 select-none">
                  <h2 className="text-lg font-black uppercase tracking-wider text-black">3. Photos & Passcode</h2>
                  <p className="text-xs font-semibold text-neutral-400">Media links and control authorization</p>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 select-none">
                    Images (comma separated URLs)
                  </label>
                  <input
                    value={images}
                    onChange={(e) => setImages(e.target.value)}
                    className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                    placeholder="https://images.unsplash.com/photo-1, https://images.unsplash.com/photo-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 select-none">
                    Verification Passcode
                  </label>
                  <input
                    type="password"
                    value={passcode}
                    required
                    onChange={(e) => setPasscode(e.target.value)}
                    className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                    placeholder="Set passcode to prevent unauthorized edits"
                  />
                </div>
              </div>

              {/* Box 4: Contact Profile */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] space-y-6">
                <div className="border-b pb-4 select-none">
                  <h2 className="text-lg font-black uppercase tracking-wider text-black">4. Contact Information</h2>
                  <p className="text-xs font-semibold text-neutral-400">Buyers will connect with you via these details</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-neutral-700 mb-2 select-none">Contact Name</label>
                    <input
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-neutral-700 mb-2 select-none">Contact Email</label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-neutral-700 mb-2 select-none">Contact Phone</label>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="+1234567890"
                    />
                  </div>
                </div>
              </div>

              {/* Submit panel */}
              <div className="pt-2">
                <button
                  disabled={loading}
                  className="w-full bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-6 py-5 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed select-none"
                >
                  {loading ? "Registering service..." : "Register Service Listing"}
                </button>
              </div>

            </form>
          </div>
        </div>
      </main>

      {/* Styled Footer */}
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
    </div>
  );
}
