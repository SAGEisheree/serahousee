"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Seller {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    stock?: number;
    capacity?: number;
    images?: string[];
    contactName?: string;
    contactEmail?: string;
    contactPhone?: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const [sellers, setSellers] = useState<Seller[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentTab, setCurrentTab] = useState<string>("overview");
    const [searchTerm, setSearchTerm] = useState("");
    const [productSearchTerm, setProductSearchTerm] = useState("");

    useEffect(() => {
        fetch("/api/sellers")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch listings");
                return res.json();
            })
            .then((data) => {
                setSellers(data || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Could not load products. Please check connection.");
                setLoading(false);
            });
    }, []);

    // Filter listings based on product search input
    const filteredSellers = sellers.filter((s) => {
        const match = productSearchTerm.trim().toLowerCase();
        if (!match) return true;
        return (
            (s.name || "").toLowerCase().includes(match) ||
            (s.description || "").toLowerCase().includes(match) ||
            (s.contactName || "").toLowerCase().includes(match) ||
            (s.contactEmail || "").toLowerCase().includes(match)
        );
    });

    return (
        <div className="min-h-screen bg-[#F9F9F8] flex font-sans text-black antialiased selection:bg-yellow-250">
            {/* Sidebar - Ditto styled */}
            <aside className="w-64 border-r-2 border-black bg-white flex flex-col justify-between shrink-0 select-none">
                <div>
                    {/* Logo Branding */}
                    <div className="px-6 py-8 border-b-2 border-black">
                        <Link href="/" className="text-2xl font-black tracking-tighter text-black flex items-center gap-1.5">
                            <span>SERAHOUSE</span>
                            <span className="w-2.5 h-2.5 bg-[#FEDC00] rounded-full border border-black inline-block"></span>
                        </Link>
                        <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-extrabold mt-1">
                            Seller Center
                        </div>
                    </div>

                    {/* Nav Items */}
                    <nav className="p-4 space-y-2.5 mt-4">
                        <button
                            onClick={() => setCurrentTab("overview")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "overview"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">📊</span>
                                <span>Overview</span>
                            </div>
                        </button>

                        <button
                            onClick={() => setCurrentTab("products")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "products"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">📦</span>
                                <span>Products</span>
                            </div>
                            <span className="bg-black text-[#FEDC00] border border-black text-[10px] font-black px-2 py-0.5 rounded-full">
                                {sellers.length}
                            </span>
                        </button>

                        <button
                            onClick={() => setCurrentTab("orders")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "orders"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">🛒</span>
                                <span>Orders</span>
                            </div>
                            <span className="bg-neutral-200 border border-neutral-300 text-neutral-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                                6
                            </span>
                        </button>

                        <button
                            onClick={() => setCurrentTab("messages")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "messages"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">💬</span>
                                <span>Messages</span>
                            </div>
                            <span className="bg-red-500 border border-black text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                                3
                            </span>
                        </button>

                        <div className="pt-2 border-t border-neutral-100 my-2"></div>

                        <button
                            onClick={() => setCurrentTab("analytics")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "analytics"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">📈</span>
                                <span>Analytics</span>
                            </div>
                        </button>

                        <button
                            onClick={() => setCurrentTab("payouts")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "payouts"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">💰</span>
                                <span>Payouts</span>
                            </div>
                        </button>

                        <button
                            onClick={() => setCurrentTab("settings")}
                            className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${currentTab === "settings"
                                    ? "bg-[#FEDC00] border-black shadow-[2px_2px_0px_0px_#000]"
                                    : "bg-transparent border-transparent hover:bg-neutral-50"
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-lg">⚙️</span>
                                <span>Settings</span>
                            </div>
                        </button>
                    </nav>
                </div>

                {/* Switch Link Bottom */}
                <div className="p-4 border-t-2 border-black">
                    <Link
                        href="/"
                        className="w-full flex items-center justify-center space-x-2 bg-neutral-100 hover:bg-neutral-200 border-2 border-black py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px]"
                    >
                        <span>🏠</span>
                        <span>Switch to buyer view</span>
                    </Link>
                </div>
            </aside>

            {/* Main Panel Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-y-auto">
                {/* Dashboard Top Header bar */}
                <header className="border-b-2 border-black bg-white px-8 py-5 flex items-center justify-between shrink-0 select-none">
                    <div className="flex items-center space-x-3">
                        <h1 className="text-xl font-black tracking-tight uppercase text-black">
                            {currentTab === "overview" ? "Seller Overview" : `${currentTab} Center`}
                        </h1>
                    </div>

                    {/* Search box & Profile block */}
                    <div className="flex items-center space-x-6">
                        <div className="relative hidden md:block">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="border-2 border-black px-4 py-1.5 rounded-full w-60 text-xs focus:outline-none placeholder:text-neutral-400 font-semibold focus:shadow-[1px_1px_0px_0px_#000]"
                            />
                            <span className="absolute right-3.5 top-2.5 text-neutral-400 text-xs">🔍</span>
                        </div>

                        {/* Notification icons */}
                        <button className="relative w-8 h-8 rounded-full border-2 border-black flex items-center justify-center bg-white hover:bg-neutral-50 transition-all font-bold">
                            🔔
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border border-black rounded-full"></span>
                        </button>

                        {/* Profile Avatar widget */}
                        <div className="flex items-center space-x-2.5 cursor-pointer">
                            <div className="w-9 h-9 rounded-full border-2 border-black bg-[#FEDC00] font-black flex items-center justify-center text-sm shadow-[1.5px_1.5px_0px_0px_#000]">
                                SA
                            </div>
                            <div className="hidden sm:block text-left">
                                <div className="text-[12px] font-black text-black leading-tight">Shenzhen AudioTech</div>
                                <div className="text-[9px] font-bold text-neutral-400 leading-none">Gold Supplier</div>
                            </div>
                            <span className="text-[9px] text-neutral-400">▼</span>
                        </div>

                        {/* CTA button */}
                        <Link
                            href="/list"
                            className="bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-4 py-2 rounded-2xl font-black text-xs uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px]"
                        >
                            + Add product
                        </Link>
                    </div>
                </header>

                {/* Dashboard inner panels container */}
                <main className="p-8 flex-1">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 select-none">
                            <div className="w-12 h-12 border-4 border-black border-t-yellow-450 rounded-full animate-spin"></div>
                            <p className="mt-4 font-black uppercase text-xs tracking-widest text-neutral-400">Loading listings...</p>
                        </div>
                    ) : error ? (
                        <div className="border-2 border-black bg-red-50 text-red-950 p-6 rounded-3xl max-w-md mx-auto text-center ditto-shadow select-none">
                            <span className="text-3xl">⚠️</span>
                            <p className="font-semibold mt-2">{error}</p>
                        </div>
                    ) : (
                        <>
                            {/* Tab 1: Overview Dashboard Content */}
                            {currentTab === "overview" && (
                                <div className="space-y-8">
                                    {/* Greeting Block */}
                                    <div className="select-none">
                                        <h2 className="text-2xl font-black text-black">Welcome back, <span className="yellow-highlight px-2 border border-black/5 shadow-sm inline-block transform -rotate-1 select-all">Shenzhen AudioTech</span></h2>
                                        <p className="text-neutral-500 font-semibold text-sm mt-1">Here is how your store is performing this month.</p>
                                    </div>

                                    {/* Overview Stats Cards grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {/* Stat CARD 1: Total Revenue */}
                                        <div className="bg-white rounded-3xl ditto-border p-6 relative overflow-hidden select-none border-2 border-black hover:translate-y-[-2px] transition-all">
                                            <div className="flex items-start justify-between">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400 block">Total revenue</span>
                                                    <span className="text-2xl font-black text-black tracking-tight">₹59,67,700</span>
                                                </div>
                                                <div className="w-10 h-10 border-2 border-black bg-orange-50 rounded-full flex items-center justify-center font-bold text-lg text-orange-600 shadow-[1px_1px_0px_0px_#000]">
                                                    $
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1.5 mt-4 text-[11px] font-extrabold text-emerald-600">
                                                <span>↗ 15.2%</span>
                                                <span className="text-neutral-400">vs last month</span>
                                            </div>
                                        </div>

                                        {/* Stat CARD 2: Orders count */}
                                        <div className="bg-white rounded-3xl ditto-border p-6 relative overflow-hidden select-none border-2 border-black hover:translate-y-[-2px] transition-all">
                                            <div className="flex items-start justify-between">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400 block">Orders</span>
                                                    <span className="text-2xl font-black text-black tracking-tight">194</span>
                                                </div>
                                                <div className="w-10 h-10 border-2 border-black bg-amber-50 rounded-full flex items-center justify-center font-bold text-lg text-amber-600 shadow-[1px_1px_0px_0px_#000]">
                                                    🛒
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1.5 mt-4 text-[11px] font-extrabold text-emerald-600">
                                                <span>↗ 8.4%</span>
                                                <span className="text-neutral-400">vs last month</span>
                                            </div>
                                        </div>

                                        {/* Stat CARD 3: Active products count fetched dynamically */}
                                        <div className="bg-white rounded-3xl ditto-border p-6 relative overflow-hidden select-none border-2 border-black hover:translate-y-[-2px] transition-all">
                                            <div className="flex items-start justify-between">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400 block">Active products</span>
                                                    <span className="text-2xl font-black text-black tracking-tight">{sellers.length}</span>
                                                </div>
                                                <div className="w-10 h-10 border-2 border-black bg-blue-50 rounded-full flex items-center justify-center font-bold text-lg text-blue-600 shadow-[1px_1px_0px_0px_#000]">
                                                    📦
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1.5 mt-4 text-[11px] font-extrabold text-[#FEDC00] bg-black px-1.5 py-0.5 rounded border border-black inline-flex">
                                                <span>↗ {sellers.length > 2 ? 2 : sellers.length} new</span>
                                                <span className="text-neutral-400 ml-1.5">vs last month</span>
                                            </div>
                                        </div>

                                        {/* Stat CARD 4: Response rate */}
                                        <div className="bg-white rounded-3xl ditto-border p-6 relative overflow-hidden select-none border-2 border-black hover:translate-y-[-2px] transition-all">
                                            <div className="flex items-start justify-between">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400 block">Response rate</span>
                                                    <span className="text-2xl font-black text-black tracking-tight">99%</span>
                                                </div>
                                                <div className="w-10 h-10 border-2 border-black bg-rose-50 rounded-full flex items-center justify-center font-bold text-lg text-rose-600 shadow-[1px_1px_0px_0px_#000]">
                                                    %
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1.5 mt-4 text-[11px] font-extrabold text-emerald-600">
                                                <span>↗ 1.1%</span>
                                                <span className="text-neutral-400">vs last month</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Graphical Widgets Section */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                        {/* Widget 1: Revenue Overview line chart */}
                                        <div className="bg-white rounded-3xl border-2 border-black p-6 ditto-shadow lg:col-span-2 select-none">
                                            <div className="flex items-center justify-between border-b pb-4 mb-4">
                                                <div>
                                                    <h3 className="text-sm font-black uppercase tracking-wider text-black">Revenue overview</h3>
                                                    <p className="text-[10px] font-semibold text-neutral-400">Monthly gross merchandise value (INR)</p>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-orange-400 border border-black inline-block"></span>
                                                    <span className="text-[10px] font-extrabold text-neutral-600">Current Year</span>
                                                </div>
                                            </div>

                                            {/* Custom SVG Line Chart matching Ditto styling */}
                                            <div className="h-64 relative">
                                                <svg className="w-full h-full" viewBox="0 0 600 240" preserveAspectRatio="none">
                                                    <defs>
                                                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="0%" stopColor="#FEDC00" stopOpacity="0.4" />
                                                            <stop offset="100%" stopColor="#F9F9F8" stopOpacity="0" />
                                                        </linearGradient>
                                                    </defs>
                                                    {/* Grid horizontal lines */}
                                                    <line x1="0" y1="40" x2="600" y2="40" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4" />
                                                    <line x1="0" y1="90" x2="600" y2="90" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4" />
                                                    <line x1="0" y1="140" x2="600" y2="140" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4" />
                                                    <line x1="0" y1="190" x2="600" y2="190" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4" />

                                                    {/* Gradient under the curve */}
                                                    <path
                                                        d="M 0 160 Q 60 165, 120 170 T 240 150 T 360 155 T 480 100 Q 540 85, 600 70 L 600 220 L 0 220 Z"
                                                        fill="url(#chartGrad)"
                                                    />
                                                    {/* Main stroke line */}
                                                    <path
                                                        d="M 0 160 Q 60 165, 120 170 T 240 150 T 360 155 T 480 100 Q 540 85, 600 70"
                                                        fill="none"
                                                        stroke="black"
                                                        strokeWidth="3.5"
                                                        strokeLinecap="round"
                                                    />
                                                    {/* Chart Nodes dots */}
                                                    <circle cx="120" cy="170" r="5" fill="#FEDC00" stroke="black" strokeWidth="2" />
                                                    <circle cx="240" cy="150" r="5" fill="#FEDC00" stroke="black" strokeWidth="2" />
                                                    <circle cx="360" cy="155" r="5" fill="#FEDC00" stroke="black" strokeWidth="2" />
                                                    <circle cx="480" cy="100" r="5" fill="#FEDC00" stroke="black" strokeWidth="2" />
                                                    <circle cx="600" cy="70" r="5" fill="#FEDC00" stroke="black" strokeWidth="2" />
                                                </svg>

                                                {/* X Axis labels */}
                                                <div className="flex justify-between text-[9px] font-black text-neutral-400 uppercase tracking-widest mt-2 px-1">
                                                    <span>Jan</span>
                                                    <span>Mar</span>
                                                    <span>May</span>
                                                    <span>Jul</span>
                                                    <span>Sep</span>
                                                    <span>Nov</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Widget 2: Traffic donut chart */}
                                        <div className="bg-white rounded-3xl border-2 border-black p-6 ditto-shadow select-none">
                                            <div className="border-b pb-4 mb-4">
                                                <h3 className="text-sm font-black uppercase tracking-wider text-black">Storefront traffic</h3>
                                                <p className="text-[10px] font-semibold text-neutral-400">Where visitors come from</p>
                                            </div>

                                            <div className="flex flex-col items-center justify-center py-4">
                                                {/* SVG Donut */}
                                                <div className="relative w-40 h-40">
                                                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                        {/* Base grey Ring */}
                                                        <circle cx="50" cy="50" r="35" fill="none" stroke="#F3F4F6" strokeWidth="12" />
                                                        {/* Blue segment (35%) - Direct */}
                                                        <circle
                                                            cx="50"
                                                            cy="50"
                                                            r="35"
                                                            fill="none"
                                                            stroke="#0284C7"
                                                            strokeWidth="12"
                                                            strokeDasharray="219.9"
                                                            strokeDashoffset="76.96"
                                                        />
                                                        {/* Orange segment (30%) - Search */}
                                                        <circle
                                                            cx="50"
                                                            cy="50"
                                                            r="35"
                                                            fill="none"
                                                            stroke="#EA580C"
                                                            strokeWidth="12"
                                                            strokeDasharray="219.9"
                                                            strokeDashoffset="142.9"
                                                        />
                                                        {/* Green segment (20%) - Featured */}
                                                        <circle
                                                            cx="50"
                                                            cy="50"
                                                            r="35"
                                                            fill="none"
                                                            stroke="#16A34A"
                                                            strokeWidth="12"
                                                            strokeDasharray="219.9"
                                                            strokeDashoffset="186.9"
                                                        />
                                                        {/* Gold/Yellow segment (15%) - RFQ Matches */}
                                                        <circle
                                                            cx="50"
                                                            cy="50"
                                                            r="35"
                                                            fill="none"
                                                            stroke="#FEDC00"
                                                            strokeWidth="12"
                                                            strokeDasharray="219.9"
                                                            strokeDashoffset="219.9"
                                                        />
                                                    </svg>
                                                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                                                        <span className="text-xl font-black">2.4k</span>
                                                        <span className="text-[8px] font-bold uppercase text-neutral-400">visits</span>
                                                    </div>
                                                </div>

                                                {/* Legends grid */}
                                                <div className="grid grid-cols-2 gap-3 mt-6 w-full text-[10px] font-black text-neutral-600">
                                                    <div className="flex items-center space-x-1.5 justify-start">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] shrink-0 border border-black/10"></span>
                                                        <span>Direct</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1.5 justify-start">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shrink-0 border border-black/10"></span>
                                                        <span>Featured</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1.5 justify-start">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-[#FEDC00] shrink-0 border border-black/10"></span>
                                                        <span>RFQ Matches</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1.5 justify-start">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] shrink-0 border border-black/10"></span>
                                                        <span>Search</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tab 2: Products Listing Dashboard Tab */}
                            {currentTab === "products" && (
                                <div className="space-y-6">
                                    {/* Title & Filter actions */}
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 select-none">
                                        <div>
                                            <h2 className="text-2xl font-black text-black">Directory Listings</h2>
                                            <p className="text-neutral-500 font-semibold text-sm mt-1">Manage and edit your active products listed in the system</p>
                                        </div>

                                        {/* Local product list search input */}
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Filter listings..."
                                                value={productSearchTerm}
                                                onChange={(e) => setProductSearchTerm(e.target.value)}
                                                className="border-2 border-black px-4 py-2 rounded-xl text-xs w-full sm:w-64 focus:outline-none placeholder:text-neutral-400 font-semibold focus:shadow-[2px_2px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000]"
                                            />
                                            <span className="absolute right-3.5 top-2.5 text-neutral-400 text-xs">🔍</span>
                                        </div>
                                    </div>

                                    {/* Listings Grid Cards or Retro Table */}
                                    {filteredSellers.length === 0 ? (
                                        <div className="bg-white rounded-3xl border-2 border-black border-dashed p-16 text-center select-none">
                                            <span className="text-4xl">📭</span>
                                            <h3 className="text-md font-black text-black mt-4">No listings found</h3>
                                            <p className="text-neutral-400 text-xs mt-1 font-semibold">Try modifying your filter search, or add a new seller service.</p>
                                            <Link
                                                href="/list"
                                                className="inline-block bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] mt-6"
                                            >
                                                + List services
                                            </Link>
                                        </div>
                                    ) : (
                                        <div className="bg-white border-2 border-black rounded-3xl divide-y-2 divide-black overflow-hidden ditto-shadow">
                                            {/* Table Header row */}
                                            <div className="bg-neutral-50 text-[10px] uppercase tracking-wider font-extrabold text-neutral-500 grid grid-cols-12 px-6 py-4 select-none">
                                                <div className="col-span-5 flex items-center">Service Listing</div>
                                                <div className="col-span-2 text-center flex items-center justify-center">Stock</div>
                                                <div className="col-span-2 text-center flex items-center justify-center">Capacity</div>
                                                <div className="col-span-3 text-right flex items-center justify-end">Actions</div>
                                            </div>

                                            {/* Dynamic rows */}
                                            {filteredSellers.map((seller) => {
                                                const firstImage = seller.images && seller.images.length > 0
                                                    ? seller.images[0]
                                                    : "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=260&auto=format&fit=crop";

                                                return (
                                                    <div
                                                        key={seller._id}
                                                        className="bg-white grid grid-cols-12 px-6 py-5 hover:bg-neutral-50/50 transition-colors items-center"
                                                    >
                                                        {/* Service block with thumbnail */}
                                                        <div className="col-span-5 flex items-center space-x-4">
                                                            <img
                                                                src={firstImage}
                                                                alt={seller.name}
                                                                onError={(e) => {
                                                                    // Fallback logic
                                                                    (e.target as HTMLImageElement).src =
                                                                        "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=260&auto=format&fit=crop";
                                                                }}
                                                                className="w-12 h-12 rounded-xl object-cover border-2 border-black/80 bg-neutral-100 shrink-0"
                                                            />
                                                            <div className="truncate">
                                                                <Link
                                                                    href={`/p/${seller.slug}`}
                                                                    className="text-sm font-black text-black hover:underline hover:text-black tracking-tight"
                                                                >
                                                                    {seller.name}
                                                                </Link>
                                                                <span className="text-[11px] font-semibold text-neutral-400 block truncate mt-0.5">
                                                                    {seller.description || "No description provided"}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Stock Badge */}
                                                        <div className="col-span-2 text-center flex justify-center">
                                                            <span className="bg-neutral-100 text-black border border-black/5 rounded-full px-3 py-1 text-xs font-bold font-mono">
                                                                {seller.stock !== undefined ? seller.stock : 0}
                                                            </span>
                                                        </div>

                                                        {/* Capacity Badge */}
                                                        <div className="col-span-2 text-center flex justify-center">
                                                            <span className={`rounded-full px-3 py-1 text-xs font-bold font-mono ${(seller.capacity || 0) > 0
                                                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                                    : "bg-red-50 text-red-700 border border-red-200"
                                                                }`}>
                                                                {seller.capacity !== undefined ? seller.capacity : 0}
                                                            </span>
                                                        </div>

                                                        {/* Action Buttons panel */}
                                                        <div className="col-span-3 text-right flex items-center justify-end space-x-2.5 select-none">
                                                            <Link
                                                                href={`/p/${seller.slug}`}
                                                                className="bg-white hover:bg-neutral-50 hover:text-black text-neutral-800 border-2 border-black text-[11px] font-black uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-[1.5px_1.5px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none inline-block text-center leading-none"
                                                            >
                                                                View
                                                            </Link>

                                                            <Link
                                                                href={`/p/${seller.slug}/edit`}
                                                                className="bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black text-[11px] font-black uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-[1.5px_1.5px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none inline-block text-center leading-none"
                                                            >
                                                                Edit
                                                            </Link>

                                                            <Link
                                                                href={`/p/${seller.slug}/delete`}
                                                                className="bg-red-50 hover:bg-red-100 text-red-600 border-2 border-black text-[11px] font-black uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-[1.5px_1.5px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none inline-block text-center leading-none"
                                                            >
                                                                Delete
                                                            </Link>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Placeholder tabs for future features */}
                            {currentTab !== "overview" && currentTab !== "products" && (
                                <div className="bg-white rounded-3xl border-2 border-black p-12 text-center text-neutral-800 max-w-xl mx-auto ditto-shadow select-none mt-12">
                                    <span className="text-4xl">🚧</span>
                                    <h2 className="text-lg font-black text-black mt-4 uppercase tracking-wider">Under Construction</h2>
                                    <p className="text-neutral-500 font-semibold text-xs mt-2 leading-relaxed">
                                        The {currentTab} module is currently being optimized. Check back soon for transactional analytics and payout integrations!
                                    </p>
                                    <button
                                        onClick={() => setCurrentTab("overview")}
                                        className="bg-[#FEDC00] hover:bg-yellow-400 text-black border-2 border-black px-5 py-2.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all ditto-shadow active:translate-x-[2px] active:translate-y-[2px] mt-6"
                                    >
                                        Return to Overview
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}
