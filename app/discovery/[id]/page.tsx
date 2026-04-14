"use client";

import { useParams, useRouter } from "next/navigation";
import { discoveryItems } from "@/data/discovery";
import { useUserStore } from "@/store/userStore";
import { requireAuth } from "@/utils/requireAuth";

export default function DetailPage() {
  const params = useParams();
  const router = useRouter();

  const id = Number(params.id);
  const item = discoveryItems.find((i) => i.id === id);

  const user = useUserStore((state) => state.user);

  if (!item) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Item not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10">

      <div className="max-w-xl mx-auto bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">

        {/* TITLE */}
        <h1 className="text-2xl font-bold">
          {item.title}
        </h1>

        {/* DETAILS */}
        <p className="mt-2 text-gray-500">
          📍 {item.location}
        </p>

        <p>⭐ {item.rating}</p>

        <p className="mt-2 font-semibold">
          💰 ₹{item.price}
        </p>

        <p className="mt-2 text-sm bg-gray-200 dark:bg-gray-700 inline-block px-2 py-1 rounded">
          {item.category}
        </p>

        {/* 🔒 LOGIN WARNING */}
        {!user && (
          <div className="mt-4 bg-yellow-100 text-yellow-800 p-3 rounded text-sm">
            Login required to book or contact 🔒
          </div>
        )}

        {/* 🔥 ACTION BUTTONS */}
        <div className="mt-6 space-y-3">

          {/* BOOK BUTTON */}
          <button
            onClick={() => {
              if (!requireAuth(user, router)) return;

              alert("Booking feature coming soon 🚀");
            }}
            className="w-full bg-green-600 text-white px-4 py-2 rounded-xl"
          >
            Book Now
          </button>

          {/* CONTACT BUTTON */}
          <button
            onClick={() => {
              if (!requireAuth(user, router)) return;

              window.open(
                `https://wa.me/919876543210?text=I am interested in ${item.title}`,
                "_blank"
              );
            }}
            className="w-full border px-4 py-2 rounded-xl"
          >
            Contact via WhatsApp
          </button>

        </div>

      </div>

    </div>
  );
}