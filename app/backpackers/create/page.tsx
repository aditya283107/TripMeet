"use client";

import { useState } from "react";
import { useGroupStore } from "@/store/groupStore";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function CreateGroup() {
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [description, setDescription] = useState("");

  const addGroup = useGroupStore((s) => s.addGroup);
  const user = useUserStore((s) => s.user);
  const router = useRouter();

  return (
    <div className="min-h-screen px-6 py-10 flex justify-center">

      <div className="w-full max-w-xl bg-white dark:bg-gray-900 p-6 rounded-2xl shadow space-y-4">

        <h1 className="text-2xl font-bold text-center">
          Create Backpacker Group 🎒
        </h1>

        {/* 🔒 LOGIN WARNING */}
        {!user && (
          <div className="bg-yellow-100 text-yellow-800 p-3 rounded text-center text-sm">
            Login required to create a group 🔒
          </div>
        )}

        {/* INPUTS */}
        <input
          placeholder="Group Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <input
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        {/* CREATE BUTTON */}
        <button
          onClick={() => {
            // 🔒 AUTH CHECK
            if (!requireAuth(user, router)) return;

            // ✅ VALIDATION
            if (!title || !destination || !description) {
              alert("Please fill all fields");
              return;
            }

            addGroup({
              id: Date.now(),
              title,
              destination,
              description,
              members: 1,
              users: [user?.name || "Guest"],
              messages: [],
              expenses: [],
            });

            alert("Group created successfully ✅");
            router.push("/backpackers");
          }}
          className="w-full bg-green-600 text-white px-4 py-3 rounded-xl"
        >
          Create Group
        </button>

      </div>

    </div>
  );
}