"use client";

import { useCircleStore } from "@/store/circleStore";

export default function Leaderboard() {
  const { points } = useCircleStore();

  const sorted = Object.entries(points).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="p-10">

      <h1 className="text-2xl font-bold mb-4">
        Leaderboard 🏆
      </h1>

      {sorted.map(([user, pts], i) => (
        <p key={i}>
          {i + 1}. {user} — {pts} pts
        </p>
      ))}

    </div>
  );
}