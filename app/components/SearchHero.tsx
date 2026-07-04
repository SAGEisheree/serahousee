"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Seller = {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  stock?: number;
  capacity?: number;
  images?: string[] | string;
};

type MissingItem = {
  name: string;
  link: string;
};

const getImages = (seller: Seller): string[] => {
  if (!seller.images) return [];
  if (Array.isArray(seller.images)) return seller.images;
  if (typeof seller.images === "string") {
    return (seller.images as string).split(",").map((item: string) => item.trim()).filter(Boolean);
  }
  return [];
};

export default function SearchHero() {
  const [q, setQ] = useState("");
  const [suggestions, setSuggestions] = useState<Seller[]>([]);
  const [missingItems, setMissingItems] = useState<MissingItem[]>([]);
  const [list, setList] = useState<Seller[]>([]);

  useEffect(() => {
    fetch("/api/sellers")
      .then((r) => r.json())
      .then((data) => setList(data || []))
      .catch(() => setList([]));
  }, []);

  useEffect(() => {
    let active = true;
    if (q.length < 2) {
      setSuggestions([]);
      setMissingItems([]);
      return;
    }

    const t = setTimeout(() => {
      fetch(`/api/search/ai?q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then((data) => {
          if (active) {
            if (data && typeof data === "object" && !Array.isArray(data)) {
              setSuggestions(data.sellers || []);
              setMissingItems(data.aiFeedback?.missing || []);
            } else {
              setSuggestions(data || []);
              setMissingItems([]);
            }
          }
        })
        .catch(() => { });
    }, 250);

    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [q]);

  const SellerCard = ({ seller }: { seller: Seller }) => {
    const images = getImages(seller);
    const firstImage = images.length > 0 ? images[0] : null;

    return (
      <Link
        key={seller.slug}
        href={`/p/${seller.slug}`}
        className="p-5 rounded-2xl bg-white ditto-border ditto-shadow ditto-shadow-hover hover:-translate-y-1 transition-all group duration-200"
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            {firstImage && (
              <div className="relative w-full h-44 mb-4 rounded-xl overflow-hidden bg-neutral-50 border border-neutral-100">
                <Image
                  src={firstImage}
                  alt={seller.name}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  unoptimized
                />
              </div>
            )}
            <div className="font-extrabold text-lg text-black group-hover:underline decoration-2 underline-offset-4 truncate">
              {seller.name.toUpperCase()}
            </div>
            <div className="text-sm text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
              {seller.description || "No description provided."}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-dashed border-neutral-200 flex justify-between items-center text-xs">
            <span className="text-neutral-500 font-medium">Stock available:</span>
            <span className="font-black text-black bg-neutral-100 px-2 py-0.5 rounded border border-black/10">
              {seller.stock ?? "--"}
            </span>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4">
      {/* Redesigned search bar with Ditto look */}
      <div className="max-w-3xl mx-auto mb-16">
        <div className="flex items-center space-x-3 bg-white ditto-border ditto-shadow rounded-full p-2.5 pl-6">
          <span className="text-xl text-neutral-400">🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search items semantically (e.g. egg puff, intel)..."
            className="flex-1 min-w-0 outline-none text-base text-black placeholder-neutral-400 font-medium"
          />
          <button className="bg-black hover:bg-neutral-800 active:scale-95 text-white px-8 py-3 rounded-full font-bold flex items-center space-x-2 transition-all cursor-pointer">
            <span>Search</span>
          </button>
        </div>
      </div>

      {missingItems.length > 0 && (
        <div className="mb-12 p-6 rounded-3xl bg-neutral-900 border-2 border-black ditto-shadow text-white">
          <h3 className="font-extrabold text-[#FEDC00] mb-2 text-xl flex items-center tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEDC00] mr-2 border border-black animate-pulse"></span>
            MISSING PROJECT ESSENTIALS
          </h3>
          <p className="text-neutral-300 text-xs mb-5 max-w-xl font-medium">
            Based on your query, we noticed these standard components aren't currently available from our local sellers list. You might need these to complete your setup:
          </p>
          <div className="flex flex-wrap gap-3">
            {missingItems.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-800 border border-neutral-700 hover:border-[#FEDC00] hover:text-[#FEDC00] px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all active:scale-95"
              >
                <span>📦 {item.name}</span>
                <span className="text-[10px] text-neutral-400 font-medium">SHOPPING LINK ↗</span>
              </a>
            ))}
          </div>
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="mb-20">
          <h3 className="font-black text-black mb-8 text-2xl flex items-center tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 mr-3 border border-black animate-pulse"></span>
            AI SUGGESTIONS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggestions.map((s) => <SellerCard key={s.slug} seller={s} />)}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-black text-black mb-8 text-2xl flex items-center tracking-tight">
          <span className="w-2.5 h-2.5 rounded-full bg-black mr-3"></span>
          OFFICIAL SELLERS
        </h3>
        {list.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {list.map((s) => <SellerCard key={s.slug} seller={s} />)}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl ditto-border border-dashed border-neutral-300">
            <p className="text-neutral-500 font-semibold text-lg">No active sellers found in the database.</p>
          </div>
        )}
      </div>
    </section>
  );
}
