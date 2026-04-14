"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function PlannerPage() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");

  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const user = useUserStore((state) => state.user);
  const router = useRouter();

  // ✅ PARSE DAYS
  const parseDays = (text: string) => {
    const parts = text.split(/Day \d+:/).slice(1);

    return parts.map((part, index) => ({
      title: `Day ${index + 1}`,
      content: part.trim(),
    }));
  };

  // 🔥 GENERATE PLAN (PROTECTED)
  const handleGenerate = async () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    if (!destination || !days || !budget || !style) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          prompt: `
Create a clean travel itinerary.

Format strictly like:

Day 1:
- Activity 1
- Activity 2

Day 2:
- Activity 1
- Activity 2

Destination: ${destination}
Days: ${days}
Budget: ₹${budget}
Style: ${style}

Also include estimated total cost at end.
`,
        }),
      });

      const data = await res.json();

      console.log("AI PLAN:", data);

      setResult(data.result);

    } catch (error) {
      console.error(error);
      alert("AI failed ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-10">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center mb-8">
        AI Trip Planner ✈️
      </h1>

      {/* 🔒 LOGIN WARNING */}
      {!user && (
        <div className="max-w-xl mx-auto mb-6 bg-yellow-100 text-yellow-800 p-3 rounded text-center">
          Login required to generate AI plans 🔒
        </div>
      )}

      {/* FORM */}
      <div className="max-w-xl mx-auto space-y-4">

        <input
          placeholder="Destination"
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setDestination(e.target.value)}
        />

        <input
          placeholder="Number of Days"
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setDays(e.target.value)}
        />

        <input
          placeholder="Budget"
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setBudget(e.target.value)}
        />

        <select
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setStyle(e.target.value)}
        >
          <option value="">Select Travel Style</option>
          <option value="Luxury">Luxury</option>
          <option value="Budget">Budget</option>
          <option value="Adventure">Adventure</option>
          <option value="Relaxation">Relaxation</option>
        </select>

        <button
          onClick={handleGenerate}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          {loading ? "Generating..." : "Generate Plan"}
        </button>

      </div>

      {/* RESULT */}
      {result && (
        <div className="mt-10 max-w-3xl mx-auto space-y-6">

          {parseDays(result).map((day, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow"
            >
              <h3 className="text-xl font-bold">
                {day.title}
              </h3>

              <p className="mt-2 whitespace-pre-line text-gray-600">
                {day.content}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}