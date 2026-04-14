"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useUserStore } from "@/store/userStore";
import { useBookingStore } from "@/store/bookingStore";
import { generateTicket } from "@/utils/generateTicket";

export default function DashboardPage() {
  const user = useUserStore((s) => s.user);
  const loadUser = useUserStore((s) => s.loadUser);

  const { bookings, loadBookings } = useBookingStore();

  useEffect(() => {
    loadUser();
    loadBookings();
  }, []);

  return (
    <div className="min-h-screen px-6 py-10 space-y-8 max-w-5xl mx-auto">

      {/* HEADER */}
      <h1 className="text-3xl font-bold">
        Welcome, {user?.name || "Guest"} 👋
      </h1>

      {/* 🔗 QUICK LINKS */}
      <div className="flex gap-4 flex-wrap">

        <Link
          href="/wishlist"
          className="px-4 py-2 bg-pink-500 text-white rounded-xl"
        >
          Wishlist ❤️
        </Link>

        <Link
          href="/history"
          className="px-4 py-2 bg-blue-600 text-white rounded-xl"
        >
          History 📜
        </Link>

      </div>

      {/* 📦 BOOKINGS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">
          My Bookings 📦
        </h2>

        {bookings.length === 0 ? (
          <p className="text-gray-500">
            No bookings yet 😢
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">

            {bookings.map((b) => (
              <div
                key={b.id}
                className="p-4 border rounded-xl shadow space-y-2 bg-white dark:bg-gray-900"
              >

                <h2 className="font-semibold text-lg">
                  {b.tour}
                </h2>

                <p>Date: {b.date}</p>
                <p>Travelers: {b.travelers}</p>

                {/* 🪪 IDS */}
                {b.ids && (
                  <div className="text-sm text-gray-500">
                    {b.ids.map((id: string, i: number) => (
                      <p key={i}>
                        ID {i + 1}: {id}
                      </p>
                    ))}
                  </div>
                )}

                {/* 🎟️ DOWNLOAD */}
                <button
                  onClick={() => generateTicket(b)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                >
                  Download Ticket 📄
                </button>

              </div>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}