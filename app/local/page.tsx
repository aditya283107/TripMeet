"use client";

import { useState } from "react";

export default function LocalConnectPage() {
  const [city, setCity] = useState("");
  const [guides, setGuides] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔥 GET LOCAL GUIDES (AI)
  const getGuides = async (city: string) => {
    if (!city) {
      alert("Enter city");
      return;
    }

    setLoading(true);
    setGuides(null);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          prompt: `
Suggest local guides or helpers in ${city}.

Include:
- Guide name
- Role (tour guide / driver / helper)
- Contact type (phone or WhatsApp style)

Format cleanly.
`,
        }),
      });

      const data = await res.json();

      console.log("LOCAL CONNECT AI:", data);

      setGuides(data.result);

    } catch (error) {
      console.error(error);
      alert("Failed to fetch guides");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-10">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center mb-8">
        🤝 Local Connect
      </h1>

      {/* INPUT */}
      <div className="max-w-xl mx-auto space-y-4">

        <input
          placeholder="Enter City (e.g. Goa, Manali)"
          className="w-full p-3 border rounded-xl"
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          onClick={() => getGuides(city)}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          {loading ? "Searching..." : "Find Local Guides"}
        </button>

      </div>

      {/* RESULT */}
      {guides && (
        <div className="mt-10 max-w-3xl mx-auto bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">

          <h2 className="text-xl font-bold mb-3">
            Available Guides
          </h2>

          <p className="whitespace-pre-line text-gray-600">
            {guides}
          </p>

        </div>
      )}

    </div>
  );
}