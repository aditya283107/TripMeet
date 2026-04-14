"use client";

import { deals } from "@/data/deals";

export default function DealsPage() {
  return (
    <div className="min-h-screen px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">
        🎟️ Deals & Offers
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {deals.map((deal) => (
          <div
            key={deal.id}
            className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow"
          >
            <h2 className="text-xl font-semibold">
              {deal.title}
            </h2>

            <p className="text-gray-500 mt-2">
              {deal.description}
            </p>

            <p className="mt-3 font-bold">
              Code: {deal.code}
            </p>

            <p className="text-green-600 mt-1">
              Save: {deal.discount}
              {deal.discount < 100 ? "%" : "₹"}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}