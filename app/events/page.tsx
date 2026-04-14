"use client";

import Link from "next/link";
import { events } from "@/data/events";

export default function EventsPage() {
  return (
    <div className="min-h-screen px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">
        🎉 Events & Festivals
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow"
          >
            <h2 className="text-xl font-semibold">
              {event.title}
            </h2>

            <p className="text-sm text-gray-500">
              📍 {event.location}
            </p>

            <p className="text-sm">
              📅 {event.date}
            </p>

            <p className="mt-2">💰 ₹{event.price}</p>

            <span className="inline-block mt-2 text-xs bg-gray-200 px-2 py-1 rounded">
              {event.type}
            </span>

            <Link href={`/events/${event.id}`}>
              <button className="mt-4 w-full bg-black text-white py-2 rounded-xl">
                View Details →
              </button>
            </Link>

          </div>
        ))}

      </div>
    </div>
  );
}