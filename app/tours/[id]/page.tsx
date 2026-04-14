"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { tours } from "@/data/tours";
import { useBookingStore } from "@/store/bookingStore";
import { useUserStore } from "@/store/userStore";
import { requireAuth } from "@/utils/requireAuth";
import { openRazorpay } from "@/utils/razorpay";

export default function TourDetailPage() {
  const params = useParams();
  const router = useRouter();

  const id = parseInt(params.id as string);
  const tour = tours.find((t) => t.id === id);

  const addBooking = useBookingStore((state) => state.addBooking);
  const user = useUserStore((state) => state.user);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [ids, setIds] = useState<string[]>([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  if (!tour) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Tour not found</h1>
        <Link href="/tours">Go back</Link>
      </div>
    );
  }

  const handleTravelersChange = (num: number) => {
    setTravelers(num);
    setIds(Array(num).fill(""));
  };

  const applyCoupon = () => {
    if (coupon === "TRIP50") {
      setDiscount(500);
      alert("₹500 OFF applied ✅");
    } else if (coupon === "GOA20") {
      setDiscount((tour.price * 20) / 100);
      alert("20% discount applied ✅");
    } else {
      setDiscount(0);
      alert("Invalid coupon ❌");
    }
  };

  const finalPrice = tour.price - discount;

  const sendEmail = (booking: any) => {
    const subject = `Trip Booking - ${booking.tour}`;
    const body = `
Booking Confirmed!

Name: ${booking.user}
Tour: ${booking.tour}
Date: ${booking.date}
Travelers: ${booking.travelers}

Thank you for choosing TripMeet ✈️
`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-5xl mx-auto space-y-6">

      {/* IMAGES */}
      <div className="grid grid-cols-2 gap-2">
        {tour.images?.map((img, i) => (
          <img key={i} src={img} className="rounded-xl h-40 w-full object-cover" />
        ))}
      </div>

      {/* INFO */}
      <h1 className="text-3xl font-bold">{tour.title}</h1>
      <p className="text-gray-500">{tour.duration}</p>
      <p className="text-gray-600">{tour.description}</p>
      <p className="text-lg font-semibold">₹{tour.price}</p>

      {/* VIDEO */}
      {tour.video && (
        <iframe src={tour.video} className="w-full h-64 rounded-xl" />
      )}

      {/* ITINERARY */}
      <div>
        <h2 className="font-semibold">Itinerary</h2>
        {tour.itinerary?.map((d, i) => (
          <p key={i}>Day {d.day}: {d.title}</p>
        ))}
      </div>

      {/* BOOK BUTTON */}
      <button
        onClick={() => {
          if (!requireAuth(user, router)) return;
          setOpen(true);
        }}
        className="bg-black text-white px-6 py-3 rounded-xl"
      >
        Book Now
      </button>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-3">

            <h2 className="text-xl font-bold">Book Tour</h2>

            <input placeholder="Name" onChange={(e) => setName(e.target.value)} className="input" />
            <input type="date" onChange={(e) => setDate(e.target.value)} className="input" />

            <input
              type="number"
              placeholder="Travelers"
              onChange={(e) => handleTravelersChange(Number(e.target.value))}
              className="input"
            />

            {/* IDS */}
            {ids.map((idValue, i) => (
              <input
                key={i}
                placeholder={`Traveler ${i + 1} ID`}
                value={idValue}
                onChange={(e) => {
                  const updated = [...ids];
                  updated[i] = e.target.value;
                  setIds(updated);
                }}
                className="input"
              />
            ))}

            {/* COUPON */}
            <input
              placeholder="Coupon"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="input"
            />

            <button onClick={applyCoupon} className="bg-black text-white px-3 py-1 rounded w-full">
              Apply
            </button>

            <p className="font-semibold">Final Price: ₹{finalPrice}</p>

            {/* 💳 PAYMENT */}
            <button
              onClick={() => {
                if (!requireAuth(user, router)) return;

                if (!name || !date || !travelers) {
                  alert("Fill all details");
                  return;
                }

                if (ids.length !== travelers || ids.some((id) => !id)) {
                  alert("Enter Govt ID for all travelers");
                  return;
                }

                const options = {
                  key: "YOUR_RAZORPAY_KEY",
                  amount: finalPrice * 100,
                  currency: "INR",
                  name: "TripMeet",
                  description: tour.title,

                  handler: function (response: any) {
                    const booking = {
                      id: Date.now(),
                      tour: tour.title,
                      date,
                      travelers,
                      user: user?.name,
                      ids,
                      paymentId: response.razorpay_payment_id,
                    };

                    addBooking(booking);

                    // 📧 EMAIL
                    sendEmail(booking);

                    // 📱 WHATSAPP
                    const whatsappMsg = `Booking Confirmed!

Tour: ${booking.tour}
Date: ${booking.date}
Travelers: ${booking.travelers}`;

                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(whatsappMsg)}`
                    );

                    // 🎉 REDIRECT
                    router.push("/booking-success");

                    setOpen(false);
                  },

                  prefill: {
                    name: user?.name,
                    email: "user@email.com",
                  },

                  theme: {
                    color: "#000000",
                  },
                };

                openRazorpay(options);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              Pay & Confirm 💳
            </button>

            <button onClick={() => setOpen(false)} className="text-gray-500 w-full">
              Cancel
            </button>

          </div>

        </div>
      )}
    </div>
  );
}