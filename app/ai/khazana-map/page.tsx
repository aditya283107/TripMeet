"use client";

import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useState } from "react";

const containerStyle = {
  width: "100%",
  height: "80vh",
};

const center = {
  lat: 22.5726, // Kolkata
  lng: 88.3639,
};

const locations = [
  { id: 1, name: "Hidden Waterfall", lat: 22.6, lng: 88.4, type: "adventure" },
  { id: 2, name: "Peace Lake", lat: 22.55, lng: 88.35, type: "peaceful" },
];

export default function KhazanaMap() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? locations
    : locations.filter((l) => l.type === filter);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Khazana Map</h1>

      {/* Filters */}
      <div className="flex gap-3 mb-4 flex-wrap">
        {["all", "adventure", "peaceful"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-2 border rounded"
          >
            {f}
          </button>
        ))}
      </div>

      <LoadScript googleMapsApiKey="YOUR_API_KEY">
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={10}>
          {filtered.map((loc) => (
            <Marker key={loc.id} position={{ lat: loc.lat, lng: loc.lng }} />
          ))}
        </GoogleMap>
      </LoadScript>
    </div>
  );
}