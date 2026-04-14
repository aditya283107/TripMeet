"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useGroupStore } from "@/store/groupStore";
import { useUserStore } from "@/store/userStore";
import { requireAuth } from "@/utils/requireAuth";

export default function GroupDetail() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  const user = useUserStore((s) => s.user);

  const {
    groups,
    joinGroup,
    sendMessage,
    addExpense,
    loadGroups,
  } = useGroupStore();

  const [msg, setMsg] = useState("");
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  // ✅ LOAD GROUPS (IMPORTANT)
  useEffect(() => {
    loadGroups();
  }, []);

  const group = groups.find((g) => g.id === id);

  if (!group) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-xl font-bold">Group not found</h1>
      </div>
    );
  }

  const total = group.expenses.reduce((sum, e) => sum + e.amount, 0);
  const perPerson = group.members > 0 ? total / group.members : 0;

  return (
    <div className="min-h-screen px-6 py-10 space-y-8 max-w-4xl mx-auto">

      {/* GROUP INFO */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow space-y-2">
        <h1 className="text-2xl font-bold">{group.title}</h1>

        <p className="text-gray-500">📍 {group.destination}</p>

        <p>{group.description}</p>

        <p className="text-sm">👥 Members: {group.members}</p>

        {/* 🔒 LOGIN WARNING */}
        {!user && (
          <div className="bg-yellow-100 text-yellow-800 p-2 rounded text-sm">
            Login required to join & interact 🔒
          </div>
        )}

        <button
          onClick={() => {
            if (!requireAuth(user, router)) return;

            joinGroup(group.id, user?.name || "Guest");
          }}
          className="mt-3 bg-black text-white px-4 py-2 rounded-xl"
        >
          Join Group
        </button>
      </div>

      {/* 🛡️ MEMBERS */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">
        <h2 className="font-semibold mb-2">Members</h2>

        <div className="space-y-1 text-sm">
          {group.users.map((u, i) => (
            <p key={i}>
              {u}{" "}
              {u === user?.name && (
                <span className="text-green-600">✅ Verified</span>
              )}
            </p>
          ))}
        </div>
      </div>

      {/* 💬 CHAT */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">
        <h2 className="font-semibold mb-3">Group Chat</h2>

        <div className="h-40 overflow-y-auto space-y-2 text-sm border p-2 rounded">
          {group.messages.length === 0 && (
            <p className="text-gray-400">No messages yet</p>
          )}

          {group.messages.map((m, i) => (
            <p key={i}>
              <b>{m.user}:</b> {m.text}
            </p>
          ))}
        </div>

        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type message"
          className="w-full p-2 border rounded mt-3"
        />

        <button
          onClick={() => {
            if (!requireAuth(user, router)) return;

            if (!msg) return;

            sendMessage(group.id, {
              user: user?.name || "Guest",
              text: msg,
            });

            setMsg("");
          }}
          className="mt-2 bg-blue-600 text-white px-3 py-2 rounded"
        >
          Send
        </button>
      </div>

      {/* 💸 EXPENSE SPLIT */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">
        <h2 className="font-semibold mb-3">Expenses</h2>

        {group.expenses.length === 0 ? (
          <p className="text-gray-400">No expenses yet</p>
        ) : (
          <div className="space-y-1 text-sm">
            {group.expenses.map((e, i) => (
              <p key={i}>
                {e.title}: ₹{e.amount}
              </p>
            ))}
          </div>
        )}

        <p className="mt-3 font-bold">
          Total: ₹{total} | Per Person: ₹{perPerson.toFixed(2)}
        </p>

        <input
          placeholder="Expense Title"
          value={expenseTitle}
          onChange={(e) => setExpenseTitle(e.target.value)}
          className="w-full p-2 border rounded mt-3"
        />

        <input
          type="number"
          placeholder="Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
          className="w-full p-2 border rounded mt-2"
        />

        <button
          onClick={() => {
            if (!requireAuth(user, router)) return;

            if (!expenseTitle || !expenseAmount) {
              alert("Enter expense details");
              return;
            }

            addExpense(group.id, {
              title: expenseTitle,
              amount: Number(expenseAmount),
            });

            setExpenseTitle("");
            setExpenseAmount("");
          }}
          className="mt-2 bg-green-600 text-white px-3 py-2 rounded"
        >
          Add Expense
        </button>
      </div>

    </div>
  );
}