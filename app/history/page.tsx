"use client";

import { useEffect } from "react";
import { useBookingStore } from "@/store/bookingStore";

export default function HistoryPage() {
  const { bookings, loadBookings } = useBookingStore();

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="p-10 space-y-4">

      <h1 className="text-2xl font-bold">
        Booking History 📜
      </h1>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b) => (
          <div key={b.id} className="p-4 border rounded-xl">
            <h2 className="font-semibold">{b.tour}</h2>
            <p>Date: {b.date}</p>
            <p>Travelers: {b.travelers}</p>
          </div>
        ))
      )}

    </div>
  );
}