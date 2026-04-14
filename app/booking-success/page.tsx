"use client";

import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">

      {/* ✅ SUCCESS ICON */}
      <div className="text-6xl mb-4">🎉</div>

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-green-600">
        Booking Confirmed ✅
      </h1>

      {/* MESSAGE */}
      <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-md">
        Your trip has been successfully booked.  
        You can download your ticket or check details in your dashboard.
      </p>

      {/* ACTION BUTTONS */}
      <div className="mt-6 flex gap-4 flex-wrap justify-center">

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-black text-white px-5 py-2 rounded-xl"
        >
          Go to Dashboard
        </button>

        <button
          onClick={() => router.push("/tours")}
          className="border px-5 py-2 rounded-xl"
        >
          Explore More Tours
        </button>

      </div>

    </div>
  );
}