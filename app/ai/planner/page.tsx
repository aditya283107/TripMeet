"use client";

import { useState } from "react";

export default function AIPlanner() {
  const [result, setResult] = useState("");

  const handleSubmit = () => {
    setResult("Sample AI itinerary generated...");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Trip Planner</h1>

      <input placeholder="Destination" className="input" />
      <input placeholder="Budget" className="input mt-2" />
      <input placeholder="Days" className="input mt-2" />

      <button
        onClick={handleSubmit}
        className="mt-4 bg-black text-white px-4 py-2 rounded"
      >
        Generate
      </button>

      {result && <p className="mt-4">{result}</p>}
    </div>
  );
}