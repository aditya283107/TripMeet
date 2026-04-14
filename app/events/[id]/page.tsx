"use client";

import { useParams } from "next/navigation";
import { events } from "@/data/events";

export default function EventDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const event = events.find((e) => e.id === id);

  if (!event) return <div className="p-10">Event not found</div>;

  return (
    <div className="p-10 max-w-xl mx-auto">

      <h1 className="text-3xl font-bold">
        {event.title}
      </h1>

      <p className="mt-2 text-gray-500">
        📍 {event.location}
      </p>

      <p>📅 {event.date}</p>

      <p className="mt-2">💰 ₹{event.price}</p>

      <p className="mt-4 text-gray-600">
        {event.description}
      </p>

      {/* BOOK */}
      <button className="mt-6 bg-green-600 text-white px-6 py-2 rounded-xl">
        Book Ticket
      </button>

      {/* WHATSAPP */}
      <a
        href={`https://wa.me/919876543210?text=I want to attend ${event.title}`}
        className="block mt-3 text-green-600"
      >
        Contact via WhatsApp
      </a>

    </div>
  );
}