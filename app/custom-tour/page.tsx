"use client";

import { useState, useEffect } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function CustomTourPage() {
  const user = useUserStore((s) => s.user);
  const router = useRouter();

  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [preferences, setPreferences] = useState("");

  const [requests, setRequests] = useState<any[]>([]);

  // ✅ LOAD EXISTING REQUESTS
  useEffect(() => {
    const stored = localStorage.getItem("customTours");
    if (stored) setRequests(JSON.parse(stored));
  }, []);

  const handleSubmit = () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    // ✅ VALIDATION
    if (!destination || !budget || !days) {
      alert("Please fill all required fields");
      return;
    }

    const data = {
      id: Date.now(),
      user: user?.name || "Guest",
      destination,
      budget,
      days,
      preferences,
      createdAt: new Date().toLocaleString(),
    };

    const updated = [...requests, data];

    localStorage.setItem("customTours", JSON.stringify(updated));
    setRequests(updated);

    alert("Custom tour request submitted ✅");

    // RESET
    setDestination("");
    setBudget("");
    setDays("");
    setPreferences("");
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-3xl mx-auto space-y-8">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center">
        Custom Tour Request ✈️
      </h1>

      {/* 🔒 LOGIN WARNING */}
      {!user && (
        <div className="bg-yellow-100 text-yellow-800 p-3 rounded text-center">
          Login required to submit request 🔒
        </div>
      )}

      {/* FORM */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow space-y-4">

        <input
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <input
          type="number"
          placeholder="Budget (₹)"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <input
          type="number"
          placeholder="Number of Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <textarea
          placeholder="Preferences (Hotels, Activities, Food, etc.)"
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          Submit Request
        </button>
      </div>

      {/* 📊 VIEW SUBMITTED REQUESTS */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          Your Requests 📋
        </h2>

        {requests.length === 0 ? (
          <p className="text-gray-500">No requests yet</p>
        ) : (
          <div className="space-y-4">
            {requests.map((r) => (
              <div
                key={r.id}
                className="p-4 border rounded-xl bg-white dark:bg-gray-900 shadow"
              >
                <p><b>Destination:</b> {r.destination}</p>
                <p><b>Budget:</b> ₹{r.budget}</p>
                <p><b>Days:</b> {r.days}</p>
                {r.preferences && (
                  <p><b>Preferences:</b> {r.preferences}</p>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Submitted: {r.createdAt}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}