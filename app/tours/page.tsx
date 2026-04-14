"use client";

import { useState } from "react";
import Link from "next/link";
import { tours } from "@/data/tours";
import { useUserStore } from "@/store/userStore";

export default function ToursPage() {
  const [filter, setFilter] = useState("All");

  const { wishlist, addToWishlist, removeFromWishlist } = useUserStore();

  // ✅ FILTER LOGIC
  const filteredTours =
    filter === "All"
      ? tours
      : tours.filter((t) => t.category === filter);

  return (
    <div className="min-h-screen px-6 py-10">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Explore Tours ✈️
      </h1>

      {/* 🔥 CATEGORY FILTER */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        {["All", "Family", "Honeymoon", "Group", "Student"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1 rounded-xl border ${
              filter === cat
                ? "bg-black text-white"
                : "bg-white dark:bg-gray-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🧳 TOURS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredTours.map((tour) => {
          const isSaved = wishlist.includes(tour.title);

          return (
            <div
              key={tour.id}
              className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow hover:shadow-xl transition space-y-2"
            >

              {/* IMAGE */}
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-48 object-cover rounded-xl"
              />

              {/* INFO */}
              <h2 className="text-xl font-bold mt-2">
                {tour.title}
              </h2>

              <p className="text-gray-500 text-sm">
                {tour.duration}
              </p>

              <p className="mt-1 font-semibold text-lg">
                ₹{tour.price}
              </p>

              {/* CATEGORY */}
              {tour.category && (
                <span className="inline-block text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">
                  {tour.category}
                </span>
              )}

              {/* ❤️ WISHLIST BUTTON */}
              <button
                onClick={() => {
                  if (isSaved) {
                    removeFromWishlist(tour.title);
                  } else {
                    addToWishlist(tour.title);
                  }
                }}
                className={`mt-2 w-full text-sm py-1 rounded border transition
                  ${
                    isSaved
                      ? "bg-red-500 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }
                `}
              >
                {isSaved ? "❤️ Saved" : "🤍 Add to Wishlist"}
              </button>

              {/* VIEW BUTTON */}
              <Link href={`/tours/${tour.id}`}>
                <button className="mt-2 w-full bg-black text-white py-2 rounded-xl hover:opacity-90 transition">
                  View Details →
                </button>
              </Link>

            </div>
          );
        })}

      </div>

      {/* ❌ EMPTY STATE */}
      {filteredTours.length === 0 && (
        <p className="text-center mt-10 text-gray-500">
          No tours found 😢
        </p>
      )}

    </div>
  );
}