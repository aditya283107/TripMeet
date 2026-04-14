"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function MysteryTripPage() {
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");

  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const user = useUserStore((state) => state.user);
  const router = useRouter();

  // 🔥 GENERATE TRIP (PROTECTED)
  const generateTrip = async () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    if (!budget || !date) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setResult(null);
    setRevealed(false);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          prompt: `
Suggest a surprise travel destination in India.
Budget: ₹${budget}
Travel date: ${date}

Only give destination name.
`,
        }),
      });

      const data = await res.json();

      console.log("MYSTERY AI:", data);

      setResult(data.result.trim());

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-10">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center mb-8">
        🎁 Mystery Trip Generator
      </h1>

      {/* 🔒 LOGIN WARNING */}
      {!user && (
        <div className="max-w-xl mx-auto mb-6 bg-yellow-100 text-yellow-800 p-3 rounded text-center">
          Login required to unlock mystery trips 🔒
        </div>
      )}

      {/* FORM */}
      <div className="max-w-xl mx-auto space-y-4">

        <input
          placeholder="Enter Budget (₹)"
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setBudget(e.target.value)}
        />

        <input
          type="date"
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setDate(e.target.value)}
        />

        <button
          onClick={generateTrip}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          {loading ? "Generating..." : "Generate Surprise 🎲"}
        </button>

      </div>

      {/* RESULT */}
      {result && (
        <div className="mt-10 text-center space-y-4">

          {!revealed ? (
            <>
              <p className="text-lg">
                🎉 Your destination is locked!
              </p>

              <p className="text-gray-500">
                Reveal after booking 😎
              </p>

              <button
                onClick={() => setRevealed(true)}
                className="bg-green-600 text-white px-6 py-2 rounded-xl"
              >
                Reveal Destination 🔓
              </button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-green-600">
                ✈️ {result}
              </h2>

              <p className="text-gray-500">
                Pack your bags! Adventure awaits 🚀
              </p>
            </>
          )}

        </div>
      )}

    </div>
  );
}