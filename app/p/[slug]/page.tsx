import React from "react";
import Image from "next/image";
import Link from "next/link";
import connectToDatabase from "@/lib/mongodb";

type Props = { params: Promise<{ slug: string }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const db = await connectToDatabase();
  const collection = db.collection("sellers");

  if (!slug) {
    return (
      <div className="min-h-screen bg-[#F9F9F8] flex items-center justify-center font-sans p-6">
        <div className="bg-white rounded-3xl ditto-border ditto-shadow p-8 max-w-md w-full text-center">
          <span className="text-4xl block mb-4">⚠️</span>
          <h1 className="text-2xl font-black text-black">Invalid slug</h1>
          <p className="text-neutral-500 font-semibold mt-2 text-sm">Please verify the URL is correct.</p>
          <Link href="/" className="inline-block mt-6 bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
            Back Home
          </Link>
        </div>
      </div>
    );
  }

  const nameRegex = new RegExp(`^${slug.replace(/-/g, "\\s*")}$`, "i");
  const seller = await collection.findOne({
    $or: [
      { slug },
      { name: { $regex: nameRegex } },
    ],
  });

  const images = Array.isArray(seller?.images)
    ? seller.images
    : typeof seller?.images === "string"
      ? seller.images.split(",").map((item: string) => item.trim()).filter(Boolean)
      : [];

  if (!seller) {
    return (
      <div className="min-h-screen bg-[#F9F9F8] flex items-center justify-center font-sans p-6">
        <div className="bg-white rounded-3xl ditto-border ditto-shadow p-8 max-w-md w-full text-center">
          <span className="text-4xl block mb-4">🔍</span>
          <h1 className="text-2xl font-black text-black">Seller not found</h1>
          <p className="text-neutral-500 font-semibold mt-2 text-sm">We couldn't locate this seller in our directory.</p>
          <Link href="/" className="inline-block mt-6 bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
            Back Home
          </Link>
        </div>
      </div>
    );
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
            <span>Browse Directory</span>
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

      {/* Main Content Area - Split Storefront Layout */}
      <main className="flex-1 px-6 py-12">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Column: Core Info & Gallery (Colspan 8) */}
            <div className="lg:col-span-8 space-y-8">

              {/* Product Hero Title & Description */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#FEDC00]/25 rounded-full blur-2xl -mr-16 -mt-16"></div>

                <span className="bg-[#FEDC00] text-black border border-black text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase">
                  VERIFIED DIRECTORY PARTNER
                </span>

                <h1 className="text-3xl md:text-5xl font-black text-black tracking-tight mt-4 mb-4 leading-none">
                  {seller.name}
                </h1>

                <p className="text-neutral-600 font-semibold text-base md:text-lg leading-relaxed whitespace-pre-wrap">
                  {seller.description}
                </p>
              </div>

              {/* Image Gallery */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] space-y-6">
                <h3 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5 select-none">
                  <span>📸</span> Listing Gallery ({images.length} photos)
                </h3>

                {images.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {images.map((src: string, i: number) => (
                      <div key={i} className="relative group overflow-hidden rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#000] aspect-[4/3] bg-neutral-100">
                        <Image
                          src={src}
                          alt={`${seller.name} preview ${i + 1}`}
                          width={600}
                          height={450}
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                          unoptimized
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-neutral-300 rounded-2xl p-12 text-center bg-neutral-50/50">
                    <span className="text-4xl mb-2 block">🖼️</span>
                    <p className="text-neutral-500 font-semibold text-sm">No promo images uploaded by seller.</p>
                  </div>
                )}
              </div>

              {/* Endorsements / Customer Reviews */}
              <div className="bg-white rounded-3xl border-2 border-black p-8 shadow-[4px_4px_0px_0px_#000] space-y-6 select-none">
                <h3 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                  <span>⭐</span> Store Ratings & Feedback
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200">
                    <div className="flex items-center space-x-1 text-yellow-500 text-sm mb-2">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                      <span className="text-xs text-neutral-400 font-bold ml-2">5.0</span>
                    </div>
                    <p className="text-xs font-bold text-black">"Outstanding customer service. Realtime stocks are always accurate, which helps tremendously."</p>
                    <span className="block text-[10px] text-neutral-400 font-semibold mt-2">— Verified Buyer</span>
                  </div>

                  <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200">
                    <div className="flex items-center space-x-1 text-yellow-500 text-sm mb-2">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                      <span className="text-xs text-neutral-400 font-bold ml-2">4.9</span>
                    </div>
                    <p className="text-xs font-bold text-black">"Extremely quick response rate. Highly recommended for service directories."</p>
                    <span className="block text-[10px] text-neutral-400 font-semibold mt-2">— TechCorp Inc.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Checkout Availability Widget (Colspan 4) */}
            <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">

              {/* Checkout / Booking / Live metrics box */}
              <div className="bg-white rounded-3xl border-2 border-black p-6 shadow-[6px_6px_0px_0px_#000] space-y-6">
                <div className="select-none">
                  <span className="text-xs font-black text-neutral-400 uppercase tracking-widest block">AVAILABILITY TRACKER</span>
                  <div className="text-2xl font-black text-black mt-1">Live Status Gauge</div>
                </div>

                {/* Stock Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-black">
                    <span className="text-neutral-550 uppercase tracking-wider">📦 Stock Units</span>
                    <span className="text-black bg-[#FEDC00] border border-black px-2 py-0.5 rounded font-black">
                      {seller.stock ?? 0} left
                    </span>
                  </div>
                  <div className="w-full bg-neutral-100 border-2 border-black h-4 rounded-full overflow-hidden">
                    <div
                      className="bg-green-500 h-full border-r-2 border-black"
                      style={{ width: `${Math.min(100, Math.max(5, ((seller.stock ?? 0) / 150) * 100))}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-neutral-400 block">Inventory remaining for immediate booking</span>
                </div>

                {/* Capacity Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-black">
                    <span className="text-neutral-550 uppercase tracking-wider">⚡ Realtime Capacity</span>
                    <span className="text-black bg-white border-2 border-black px-2 py-0.5 rounded font-black">
                      {seller.capacity ?? 0}% capacity
                    </span>
                  </div>
                  <div className="w-full bg-neutral-100 border-2 border-black h-4 rounded-full overflow-hidden">
                    <div
                      className="bg-yellow-400 h-full border-r-2 border-black"
                      style={{ width: `${Math.min(100, Math.max(5, (seller.capacity ?? 0)))}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-neutral-400 block">Current load capacity before rate-limiting</span>
                </div>

                {/* Action button */}
                <a
                  href={`mailto:${seller.contactEmail || "#"}`}
                  className="w-full block text-center bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none select-none"
                >
                  Contact Seller Now
                </a>
              </div>

              {/* Owner Actions Area */}
              <div className="bg-white rounded-3xl border-2 border-black p-6 shadow-[4px_4px_0px_0px_#000] space-y-4 select-none">
                <span className="text-[10px] font-black text-neutral-400 tracking-wider uppercase block">Listing settings</span>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href={`/p/${slug}/edit`}
                    className="text-center bg-white hover:bg-neutral-50 text-black border-2 border-black py-3 rounded-xl font-black uppercase tracking-wider text-xs transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    Edit Info
                  </Link>
                  <Link
                    href={`/p/${slug}/delete`}
                    className="text-center bg-red-50 hover:bg-red-100 text-red-650 border-2 border-black py-3 rounded-xl font-black uppercase tracking-wider text-xs transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    Remove
                  </Link>
                </div>
              </div>

              {/* Direct Info Card */}
              <div className="bg-[#FEDC00]/10 rounded-3xl border-2 border-dashed border-black/35 p-6 space-y-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5 select-none">
                  <span>📞</span> Partner Contacts
                </h3>
                <div className="space-y-3 font-semibold text-xs text-black">
                  {seller.contactName && (
                    <div>
                      <span className="text-[10px] text-neutral-500 font-bold uppercase block">Representative</span>
                      <span className="font-bold">{seller.contactName}</span>
                    </div>
                  )}
                  {seller.contactEmail && (
                    <div>
                      <span className="text-[10px] text-neutral-500 font-bold uppercase block">Direct Email</span>
                      <a href={`mailto:${seller.contactEmail}`} className="underline hover:text-neutral-700 font-bold break-all">
                        {seller.contactEmail}
                      </a>
                    </div>
                  )}
                  {seller.contactPhone && (
                    <div>
                      <span className="text-[10px] text-neutral-500 font-bold uppercase block">Phone Line</span>
                      <a href={`tel:${seller.contactPhone}`} className="underline hover:text-neutral-700 font-bold">
                        {seller.contactPhone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

            </div>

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
