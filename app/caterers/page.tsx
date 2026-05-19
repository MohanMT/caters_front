"use client";

import axios from "axios";
import { useEffect, useState, useMemo } from "react";

interface Caterer {
  _id: string;
  name: string;
  location: string;
  pricePerPlate: number;
  cuisines: string[];
  rating: number;
}

const PRICE_OPTIONS = [
  { label: "All", value: "" },
  { label: "Under ₹300", value: "300" },
  { label: "Under ₹500", value: "500" },
  { label: "Under ₹800", value: "800" },
  { label: "Under ₹1200", value: "1200" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-4 h-4 ${s <= Math.round(rating) ? "text-amber-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm text-gray-500 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="skeleton h-6 w-3/4 mb-3" />
      <div className="skeleton h-4 w-1/2 mb-2" />
      <div className="skeleton h-4 w-1/3 mb-4" />
      <div className="flex gap-2 mb-4">
        <div className="skeleton h-6 w-16" />
        <div className="skeleton h-6 w-20" />
        <div className="skeleton h-6 w-14" />
      </div>
      <div className="skeleton h-4 w-24" />
    </div>
  );
}

function CatererCard({ caterer, index }: { caterer: Caterer; index: number }) {
  return (
    <div
      className="animate-slide-up bg-white rounded-2xl shadow-sm card-hover overflow-hidden border border-orange-50"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div
        className="h-1.5 w-full"
        style={{ background: `hsl(${(index * 47) % 360}, 70%, 55%)` }}
      />
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">{caterer.name}</h2>
          <span className="ml-2 shrink-0 bg-orange-50 text-orange-600 text-sm font-semibold px-2.5 py-1 rounded-full border border-orange-100">
            ₹{caterer.pricePerPlate}
            <span className="text-xs font-normal text-orange-400">/plate</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
          <svg className="w-4 h-4 text-orange-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {caterer.location}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {caterer.cuisines.map((c) => (
            <span key={c} className="tag text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full border border-gray-200 cursor-default">
              {c}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <StarRating rating={caterer.rating} />
          <button className="btn-primary text-white text-sm font-medium px-4 py-1.5 rounded-full">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CaterersPage() {
  const [caterers, setCaterers] = useState<Caterer[]>([]);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/caterers/")
      .then((res) => setCaterers(res.data))
      .catch(() => setError("Failed to load caterers. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      caterers.filter((c) => {
        const nameMatch = c.name.toLowerCase().includes(search.toLowerCase());
        const priceMatch = maxPrice === "" || c.pricePerPlate <= Number(maxPrice);
        return nameMatch && priceMatch;
      }),
    [caterers, search, maxPrice]
  );

  return (
    <div className="min-h-screen" style={{ background: "#f8f5f0" }}>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍽️</span>
            <span className="text-xl font-extrabold text-orange-600 tracking-tight">CaterEase</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-orange-600 transition-colors">Home</a>
            <a href="#" className="hover:text-orange-600 transition-colors">About</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Contact</a>
          </div>
          <button className="btn-primary text-white text-sm font-semibold px-5 py-2 rounded-full">
            Get Started
          </button>
        </div>
      </nav>

      {/* ── Hero + Search + Filters + Cards (all one section) ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-red-600 to-rose-700">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">

          {/* Headline */}
          <div className="text-center text-white animate-fade-in mb-10">
            <div className="animate-hero-float inline-block text-6xl mb-4">🍛</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
              Find Your Perfect
              <span className="block text-yellow-300">Caterer</span>
            </h1>
            <p className="text-lg sm:text-xl text-orange-100 max-w-xl mx-auto">
              Discover top-rated caterers for weddings, events &amp; celebrations — all in one place.
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-8 mt-8 text-center">
              {[
                { label: "Caterers", value: caterers.length || "50+" },
                { label: "Cities", value: "20+" },
                { label: "Happy Clients", value: "5K+" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold text-yellow-300">{s.value}</div>
                  <div className="text-sm text-orange-200">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── White card: search + filters + results ── */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 animate-slide-up">

            {/* Search bar */}
            <div className="flex gap-2 mb-5">
              <div className="relative flex-1">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search caterers by name…"
                  className="search-input w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="btn-primary text-white px-6 py-3 rounded-xl text-sm font-semibold shrink-0">
                Search
              </button>
            </div>

            {/* Price filter pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-sm font-medium text-gray-500 self-center mr-1">Price:</span>
              {PRICE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setMaxPrice(opt.value)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                    maxPrice === opt.value
                      ? "bg-orange-600 text-white border-orange-600 shadow-md"
                      : "bg-gray-50 text-gray-600 border-gray-200 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Results count */}
            {!loading && !error && (
              <p className="text-sm text-gray-500 mb-5">
                Showing{" "}
                <span className="font-semibold text-orange-600">{filtered.length}</span>{" "}
                caterer{filtered.length !== 1 ? "s" : ""}
                {search && (
                  <> for &ldquo;<span className="font-medium text-gray-700">{search}</span>&rdquo;</>
                )}
              </p>
            )}

            {/* Error */}
            {error && (
              <div className="text-center py-16 animate-fade-in">
                <div className="text-5xl mb-4">⚠️</div>
                <p className="text-gray-600 text-lg mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="btn-primary text-white px-6 py-2.5 rounded-full font-medium"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Skeleton */}
            {loading && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            )}

            {/* Caterer cards */}
            {!loading && !error && filtered.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((caterer, i) => (
                  <CatererCard key={caterer._id} caterer={caterer} index={i} />
                ))}
              </div>
            )}

            {/* Empty state */}
            {!loading && !error && filtered.length === 0 && (
              <div className="text-center py-20 animate-fade-in">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">No caterers found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or price filter.</p>
                <button
                  onClick={() => { setSearch(""); setMaxPrice(""); }}
                  className="btn-primary text-white px-6 py-2.5 rounded-full font-medium"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-900 text-gray-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍽️</span>
            <span className="font-bold text-white">CaterEase</span>
          </div>
          <p>© {new Date().getFullYear()} CaterEase. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-orange-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
