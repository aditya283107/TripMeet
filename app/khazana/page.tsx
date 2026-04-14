"use client";

import { useEffect, useState } from "react";

type Place = {
  name: string;
  coords: [number, number];
  type: "adventure" | "peaceful" | "couple";
};

export default function KhazanaMap() {
  const [filter, setFilter] = useState("all");

  const places: Place[] = [
    { name: "Hidden Beach", coords: [22.6, 88.3], type: "peaceful" },
    { name: "Secret Cafe", coords: [22.7, 88.4], type: "couple" },
    { name: "Adventure Hill", coords: [22.65, 88.35], type: "adventure" },
  ];

  useEffect(() => {
    let map: any;

    if (typeof window !== "undefined") {
      import("leaflet").then((L) => {
        // prevent duplicate map init
        const container = L.DomUtil.get("map");
        if (container != null) {
          container._leaflet_id = null;
        }

        map = L.map("map").setView([22.67, 88.37], 10);

        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: "© OpenStreetMap",
          }
        ).addTo(map);

        // FILTERED PLACES
        const filtered =
          filter === "all"
            ? places
            : places.filter((p) => p.type === filter);

        filtered.forEach((p) => {
          L.marker(p.coords)
            .addTo(map)
            .bindPopup(`<b>${p.name}</b><br/>${p.type}`);
        });
      });
    }

    return () => {
      if (map) map.remove();
    };
  }, [filter]);

  return (
    <div className="min-h-screen px-6 py-10 space-y-6">

      <h1 className="text-3xl font-bold">
        Khazana Map 🗺️ (Hidden Gems)
      </h1>

      {/* 🎯 FILTERS */}
      <div className="flex gap-3 flex-wrap">

        <button
          onClick={() => setFilter("all")}
          className="px-4 py-2 rounded bg-black text-white"
        >
          All
        </button>

        <button
          onClick={() => setFilter("adventure")}
          className="px-4 py-2 rounded border"
        >
          Adventure
        </button>

        <button
          onClick={() => setFilter("peaceful")}
          className="px-4 py-2 rounded border"
        >
          Peaceful
        </button>

        <button
          onClick={() => setFilter("couple")}
          className="px-4 py-2 rounded border"
        >
          Couple
        </button>

      </div>

      {/* 🗺️ MAP */}
      <div
        id="map"
        className="h-[500px] w-full rounded-2xl shadow"
      />

      {/* 📍 LEGEND */}
      <div className="text-sm text-gray-500">
        <p>📍 Adventure = thrill places</p>
        <p>🌿 Peaceful = calm nature spots</p>
        <p>❤️ Couple = romantic places</p>
      </div>

    </div>
  );
}