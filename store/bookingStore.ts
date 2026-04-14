import { create } from "zustand";

type Booking = {
  id: number;
  tour: string;
  date: string;
  travelers: number;
  user?: string;
  ids?: string[]; // 🪪 Govt IDs
};

type BookingStore = {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  loadBookings: () => void;
  clearBookings: () => void;
  removeBooking: (id: number) => void;
};

export const useBookingStore = create<BookingStore>((set) => ({
  bookings: [],

  // ✅ ADD BOOKING
  addBooking: (booking) =>
    set((state) => {
      const updated = [...state.bookings, booking];

      if (typeof window !== "undefined") {
        localStorage.setItem("bookings", JSON.stringify(updated));
      }

      return { bookings: updated };
    }),

  // ✅ LOAD BOOKINGS
  loadBookings: () => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem("bookings");

    if (stored) {
      set({ bookings: JSON.parse(stored) });
    }
  },

  // ✅ CLEAR ALL BOOKINGS
  clearBookings: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("bookings");
    }
    set({ bookings: [] });
  },

  // ✅ REMOVE SINGLE BOOKING
  removeBooking: (id) =>
    set((state) => {
      const updated = state.bookings.filter((b) => b.id !== id);

      if (typeof window !== "undefined") {
        localStorage.setItem("bookings", JSON.stringify(updated));
      }

      return { bookings: updated };
    }),
}));