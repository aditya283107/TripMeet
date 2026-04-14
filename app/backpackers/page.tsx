"use client";

import Link from "next/link";
import { useGroupStore } from "@/store/groupStore";

export default function BackpackersPage() {
  const groups = useGroupStore((state) => state.groups);

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Backpacker Groups 🎒
      </h1>

      <Link href="/backpackers/create">
        <button className="mb-6 bg-black text-white px-4 py-2 rounded">
          Create Group
        </button>
      </Link>

      <div className="space-y-4">
        {groups.map((g) => (
          <div key={g.id} className="p-4 border rounded-xl">

            <h2 className="font-semibold">{g.title}</h2>
            <p>{g.destination}</p>
            <p>Members: {g.members}</p>

            <Link href={`/backpackers/${g.id}`}>
              View
            </Link>

          </div>
        ))}
      </div>

    </div>
  );
}