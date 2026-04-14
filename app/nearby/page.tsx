"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function NearbyPage() {
  const [location, setLocation] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const user = useUserStore((state) => state.user);
  const router = useRouter();

  // 📍 DETECT LOCATION (PROTECTED)
  const detectLocation = () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = `${pos.coords.latitude}, ${pos.coords.longitude}`;
        setLocation(loc);
      },
      () => {
        alert("Location permission denied");
      }
    );
  };

  // 🔥 GET AI NEARBY (PROTECTED EXTRA SAFETY)
  const getNearby = async (loc: string) => {
    if (!requireAuth(user, router)) return;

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
Suggest cafes, places and activities near:
${loc}

Give:
- Top cafes
- Tourist places
- Fun activities
`,
        }),
      });

      const data = await res.json();

      console.log("NEARBY AI:", data);

      setResult(data.result);

    } catch (error) {
      console.error(error);
      alert("Failed to fetch nearby places ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-10">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center mb-8">
        📍 Nearby Explore
      </h1>

      {/* 🔒 LOGIN WARNING */}
      {!user && (
        <div className="max-w-xl mx-auto mb-6 bg-yellow-100 text-yellow-800 p-3 rounded text-center">
          Login required to detect location & explore nearby 🔒
        </div>
      )}

      {/* BUTTON */}
      <div className="text-center">
        <button
          onClick={detectLocation}
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          Detect My Location
        </button>
      </div>

      {/* LOCATION */}
      {location && (
        <div className="mt-6 text-center space-y-3">

          <p className="text-gray-500">
            📌 Location: {location}
          </p>

          <button
            onClick={() => getNearby(location)}
            className="bg-green-600 text-white px-5 py-2 rounded-xl"
          >
            {loading ? "Loading..." : "Explore Nearby"}
          </button>

        </div>
      )}

      {/* RESULT */}
      {result && (
        <div className="mt-10 max-w-3xl mx-auto bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">

          <h2 className="text-xl font-bold mb-3">
            Nearby Suggestions
          </h2>

          <p className="whitespace-pre-line text-gray-600">
            {result}
          </p>

        </div>
      )}

    </div>
  );
}