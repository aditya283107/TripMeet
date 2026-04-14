"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { requireAuth } from "@/utils/requireAuth";

export default function BudgetPage() {
  const [budget, setBudget] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const user = useUserStore((s) => s.user);
  const router = useRouter();

  const optimize = async () => {
    // 🔒 AUTH CHECK
    if (!requireAuth(user, router)) return;

    // ✅ VALIDATION
    if (!budget || Number(budget) <= 0) {
      alert("Enter a valid budget");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        body: JSON.stringify({
          prompt: `
Optimize a travel budget of ₹${budget}.

Give:
1. Cost breakdown (stay, food, travel, activities)
2. Smart saving tips
3. Best budget allocation
Format properly with headings.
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
        AI Budget Optimizer 💸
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
          type="number"
          placeholder="Enter your total budget (₹)"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full p-3 border rounded-xl dark:bg-gray-800"
        />

        <button
          onClick={optimize}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          {loading ? "Optimizing..." : "Optimize Budget"}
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