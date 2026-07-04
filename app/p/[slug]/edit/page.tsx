"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const [passcode, setPasscode] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState(0);
  const [capacity, setCapacity] = useState(0);
  const [images, setImages] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  useEffect(() => {
    if (verified) {
      fetch(`/api/sellers/${slug}`)
        .then((r) => r.json())
        .then((data) => {
          setName(data.name || "");
          setDescription(data.description || "");
          setStock(data.stock || 0);
          setCapacity(data.capacity || 0);
          setImages(Array.isArray(data.images) ? data.images.join(", ") : (data.images || ""));
          setContactName(data.contactName || "");
          setContactEmail(data.contactEmail || "");
          setContactPhone(data.contactPhone || "");
        })
        .catch(() => setError("Failed to load seller data"));
    }
  }, [verified, slug]);

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("Verifying with passcode:", passcode);
      const res = await fetch(`/api/sellers/${slug}/verify`, {
        method: "POST",
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      console.log("Verify response:", data);

      if (data.valid) {
        setVerified(true);
      } else {
        setError(data.error || "Incorrect passcode");
      }
    } catch (err) {
      console.error("Verify error:", err);
      setError("Verification failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const body = { name, description, stock, capacity, images, passcode, contactName, contactEmail, contactPhone };
      console.log("Updating with body:", body);
      const res = await fetch(`/api/sellers/${slug}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      const data = await res.json();
      console.log("Update response:", data);

      if (data.ok) {
        router.push(`/p/${slug}`);
      } else {
        setError(data.error || "Update failed");
      }
    } catch (err) {
      console.error("Update error:", err);
      setError("Update failed");
    } finally {
      setLoading(false);
    }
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
          <Link href="#" className="hover:text-black flex items-center space-x-1 transition-colors">
            <span>Solutions</span>
            <span className="text-[10px] text-neutral-400">▼</span>
          </Link>
        </nav>

        {/* Action Button Group */}
        <div className="flex items-center space-x-4">
          <Link
            href={`/p/${slug}`}
            className="text-[14px] font-bold text-black hover:underline hidden sm:inline-block"
          >
            Back to Listing
          </Link>
          <Link
            href="/list"
            className="bg-black hover:bg-neutral-800 text-white font-bold text-[14px] px-5 py-2.5 rounded-full border border-black transition-all active:scale-95 leading-none"
          >
            List service
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl ditto-border ditto-shadow overflow-hidden">
            {!verified ? (
              <>
                <div className="bg-white border-b-2 border-black p-8 text-center relative overflow-hidden select-none">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl -mr-16 -mt-16"></div>
                  <h1 className="text-2xl md:text-3xl font-black text-black">Verify <span className="yellow-highlight px-2 border border-black/5 shadow-sm inline-block transform -rotate-1">Passcode</span></h1>
                  <p className="text-neutral-500 font-semibold text-sm mt-3">Enter the passcode to unlock and edit this listing</p>
                </div>

                <form onSubmit={handleVerify} className="p-8 space-y-6 bg-white">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 flex items-center gap-1.5 select-none">
                      <span>🔑</span> Passcode
                    </label>
                    <input
                      type="password"
                      value={passcode}
                      required
                      onChange={(e) => setPasscode(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="Enter passcode"
                    />
                  </div>
                  {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}
                  <div>
                    <button
                      disabled={loading}
                      className="w-full bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-6 py-4 rounded-xl font-black text-sm uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed select-none"
                    >
                      {loading ? "Verifying..." : "Verify Passcode"}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <div className="bg-white border-b-2 border-black p-8 text-center relative overflow-hidden select-none">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl -mr-16 -mt-16"></div>
                  <h1 className="text-2xl md:text-3xl font-black text-black">Edit <span className="yellow-highlight px-2 border border-black/5 shadow-sm inline-block transform -rotate-1">Listing</span></h1>
                  <p className="text-neutral-500 font-semibold text-sm mt-3">Modify details about your directory listing</p>
                </div>

                <form onSubmit={handleUpdate} className="p-8 space-y-6 bg-white">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 flex items-center gap-1.5 select-none">
                      <span>🏷️</span> Service Name
                    </label>
                    <input
                      value={name}
                      required
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="Enter service name"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 flex items-center gap-1.5 select-none">
                      <span>📝</span> Description
                    </label>
                    <textarea
                      value={description}
                      required
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] h-32 resize-none"
                      placeholder="Describe your service in detail..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 flex items-center gap-1.5 select-none">
                        <span>📦</span> Stock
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
                      <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 flex items-center gap-1.5 select-none">
                        <span>⚡</span> Capacity (realtime)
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

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-black mb-2 flex items-center gap-1.5 select-none">
                      <span>📸</span> Images (comma separated URLs)
                    </label>
                    <input
                      value={images}
                      onChange={(e) => setImages(e.target.value)}
                      className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                      placeholder="https://images.unsplash.com/photo-1, https://images.unsplash.com/photo-2"
                    />
                  </div>

                  <div className="border-2 border-dashed border-neutral-300 rounded-2xl p-6 bg-neutral-50/50 mt-8 space-y-4">
                    <h3 className="text-sm font-black uppercase tracking-wider text-black flex items-center gap-2 mb-2 select-none">
                      <span>📞</span> Contact Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wider text-neutral-700 mb-2 select-none">Contact Name</label>
                        <input
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] bg-white"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wider text-neutral-700 mb-2 select-none">Contact Email</label>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] bg-white"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase tracking-wider text-neutral-700 mb-2 select-none">Contact Phone</label>
                        <input
                          type="tel"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          className="w-full border-2 border-black px-4 py-3 rounded-xl focus:outline-none focus:bg-yellow-50/20 transition-all text-black font-medium text-sm placeholder:text-neutral-400 focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] bg-white"
                          placeholder="+1234567890"
                        />
                      </div>
                    </div>
                  </div>

                  {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

                  <div className="flex space-x-4 pt-4 select-none">
                    <button
                      type="button"
                      onClick={() => setVerified(false)}
                      className="flex-1 bg-white hover:bg-neutral-50 text-black border-2 border-black px-6 py-4 rounded-xl font-black uppercase tracking-wider text-sm transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    >
                      Cancel
                    </button>
                    <button
                      disabled={loading}
                      className="flex-1 bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-6 py-4 rounded-xl font-black uppercase tracking-wider text-sm transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Updating..." : "Update Listing"}
                    </button>
                  </div>
                </form>
              </>
            )}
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
