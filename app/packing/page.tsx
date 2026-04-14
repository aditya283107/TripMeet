"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function PackingPage() {
  const [destination, setDestination] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const user = useUserStore((s) => s.user);
  const router = useRouter();

  const generate = async () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    // ✅ VALIDATION
    if (!destination) {
      alert("Enter a destination");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        body: JSON.stringify({
          prompt: `
Generate a detailed packing list for a trip to ${destination}.

Include:
1. Clothes (based on weather)
2. Essentials (documents, toiletries)
3. Travel items (gadgets, accessories)
4. Optional items

Format with clear headings and bullet points.
`,
        }),
      });

      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      alert("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-2xl mx-auto space-y-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold">
        AI Packing List 🎒
      </h1>

      {/* 🔒 LOGIN WARNING */}
      {!user && (
        <div className="bg-yellow-100 text-yellow-800 p-3 rounded">
          Login required to use AI features 🔒
        </div>
      )}

      {/* INPUT CARD */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow space-y-4">

        <input
          placeholder="Enter destination (e.g. Goa, Manali)"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <button
          onClick={generate}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          {loading ? "Generating..." : "Generate Packing List"}
        </button>

      </div>

      {/* RESULT */}
      {result && (
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow whitespace-pre-line text-sm">
          {result}
        </div>
      )}

    </div>
  );
}