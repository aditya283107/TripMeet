"use client";

import { useState } from "react";
import Link from "next/link";
import { discoveryItems } from "@/data/discovery";

export default function DiscoveryPage() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(10000);

  const categories = [
    "All",
    "Sightseeing",
    "Rentals",
    "Stay",
    "Activities",
    "Food & Cafes",
    "Emergency Help",
  ];

  // ✅ FILTER LOGIC
  const filtered = discoveryItems.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      item.price <= maxPrice
  );

  return (
    <div className="min-h-screen px-6 py-10">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        🌍 Explore Marketplace
      </h1>

      {/* 🔥 FILTER SECTION */}
      <div className="mb-8 space-y-6">

        {/* CATEGORY FILTER */}
        <div className="flex gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1 rounded-xl border ${
                category === cat
                  ? "bg-black text-white"
                  : "bg-white dark:bg-gray-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 💰 PRICE FILTER UI */}
        <div className="max-w-md">

          <p className="text-sm font-medium mb-1">
            Max Price: ₹{maxPrice}
          </p>

          <input
            type="range"
            min="0"
            max="10000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full"
          />

        </div>

      </div>

      {/* 🧳 LIST */}
      <div className="grid md:grid-cols-3 gap-6">

        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h2 className="font-semibold text-lg">
              {item.title}
            </h2>

            <p className="text-sm text-gray-500">
              📍 {item.location}
            </p>

            <p className="mt-1">⭐ {item.rating}</p>

            <p className="font-semibold mt-2">
              ₹{item.price}
            </p>

            {/* CATEGORY */}
            <span className="inline-block mt-2 text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">
              {item.category}
            </span>

            <Link href={`/discovery/${item.id}`}>
              <button className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:opacity-90 transition">
                View Details →
              </button>
            </Link>
          </div>
        ))}

      </div>

      {/* ❌ EMPTY STATE */}
      {filtered.length === 0 && (
        <p className="text-center mt-10 text-gray-500">
          No items found for selected filters
        </p>
      )}

    </div>
  );
}