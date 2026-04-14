"use client";

import { useState } from "react";
import { discoveryItems } from "@/data/discovery";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";
import { useBookingStore } from "@/store/bookingStore";
import Link from "next/link";

export default function DiscoverPage() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [minRating, setMinRating] = useState(0);
  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");

  const { user, wishlist, addToWishlist, removeFromWishlist } = useUserStore();
  const router = useRouter();
  const addBooking = useBookingStore((s) => s.addBooking);

  // ✅ FILTER LOGIC
  const filtered = discoveryItems.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      item.price <= maxPrice &&
      item.rating >= minRating &&
      (location === "" ||
        item.location.toLowerCase().includes(location.toLowerCase())) &&
      item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 py-10 space-y-8 max-w-6xl mx-auto">

      {/* HEADER */}
      <h1 className="text-3xl font-bold">
        Discover Marketplace 🛒
      </h1>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Search (e.g. cafe, trek)"
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border rounded-xl"
      />

      {/* 🎯 FILTERS */}
      <div className="grid md:grid-cols-4 gap-4">

        {/* CATEGORY */}
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option>All</option>
          <option>Rentals</option>
          <option>Food & Cafes</option>
          <option>Activities</option>
          <option>Stay</option>
          <option>Sightseeing</option>
        </select>

        {/* PRICE */}
        <div>
          <input
            type="range"
            min="0"
            max="10000"
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm">Max: ₹{maxPrice}</p>
        </div>

        {/* RATING */}
        <input
          type="number"
          placeholder="Min Rating (4+)"
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="p-2 border rounded"
        />

        {/* LOCATION */}
        <input
          placeholder="Location (Goa, Delhi...)"
          onChange={(e) => setLocation(e.target.value)}
          className="p-2 border rounded"
        />

      </div>

      {/* EMPTY STATE */}
      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center">
          No results found 😢
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {filtered.map((item) => {
            const isSaved = wishlist.includes(item.title);

            return (
              <div
                key={item.id}
                className="border rounded-2xl shadow hover:shadow-lg transition bg-white dark:bg-gray-900"
              >

                {/* 🖼️ IMAGE */}
                <img
                  src={item.image}
                  className="w-full h-40 object-cover rounded-t-2xl"
                />

                <div className="p-4 space-y-2">

                  {/* TITLE */}
                  <h2 className="font-semibold text-lg">
                    {item.title}
                  </h2>

                  {/* DETAILS */}
                  <p className="text-sm text-gray-500">
                    📍 {item.location}
                  </p>

                  <p className="text-sm">
                    ⭐ {item.rating}
                  </p>

                  <p className="font-semibold">
                    ₹{item.price}
                  </p>

                  {/* ❤️ WISHLIST */}
                  <button
                    onClick={() => {
                      if (isSaved) {
                        removeFromWishlist(item.title);
                      } else {
                        addToWishlist(item.title);
                      }
                    }}
                    className={`w-full text-sm py-1 rounded border transition
                      ${
                        isSaved
                          ? "bg-red-500 text-white"
                          : "hover:bg-gray-100 dark:hover:bg-gray-800"
                      }
                    `}
                  >
                    {isSaved ? "❤️ Saved" : "🤍 Wishlist"}
                  </button>

                  {/* ACTIONS */}
                  <div className="flex gap-2 mt-2">

                    {/* VIEW */}
                    <Link href={`/discover/${item.id}`} className="w-full">
                      <button className="px-3 py-2 border rounded w-full">
                        View
                      </button>
                    </Link>

                    {/* BOOK */}
                    <button
                      onClick={() => {
                        if (!requireAuth(user, router)) return;

                        const booking = {
                          id: Date.now(),
                          tour: item.title,
                          date: new Date().toISOString(),
                          travelers: 1,
                          user: user?.name,
                        };

                        addBooking(booking);

                        alert("Booked successfully ✅");
                      }}
                      className="bg-black text-white px-3 py-2 rounded w-full"
                    >
                      Book
                    </button>

                  </div>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}