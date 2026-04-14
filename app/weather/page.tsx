"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function WeatherPage() {
  const [location, setLocation] = useState("");
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  const user = useUserStore((s) => s.user);
  const router = useRouter();

  const getAdvice = async () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    // ✅ VALIDATION
    if (!location) {
      alert("Enter location");
      return;
    }

    setLoading(true);
    setAdvice("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        body: JSON.stringify({
          prompt: `
Give travel advice based on weather in ${location}.

Include:
- What to wear
- Best activities
- Travel tips
- Safety advice
`,
        }),
      });

      const data = await res.json();
      setAdvice(data.result);
    } catch (err) {
      alert("Error ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-2xl mx-auto space-y-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold">
        Weather & Travel Advice 🌦️
      </h1>

      {/* 🔒 LOGIN WARNING */}
      {!user && (
        <div className="bg-yellow-100 text-yellow-800 p-3 rounded">
          Login required to use AI features 🔒
        </div>
      )}

      {/* INPUT */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow space-y-4">

        <input
          placeholder="Enter location (e.g. Goa, Delhi)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <button
          onClick={getAdvice}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          {loading ? "Analyzing..." : "Get Travel Advice"}
        </button>

      </div>

      {/* AI RESULT */}
      {advice && (
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow whitespace-pre-line text-sm">
          {advice}
        </div>
      )}

    </div>
  );
}
