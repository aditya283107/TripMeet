"use client";

import { useState } from "react";

export default function ContactPage() {
  const [msg, setMsg] = useState("");

  const send = () => {
    alert("Message sent ✅");
    setMsg("");
  };

  return (
    <div className="p-10 max-w-3xl mx-auto space-y-4">

      <h1 className="text-3xl font-bold">Contact Us 📞</h1>

      <input placeholder="Your Email" className="w-full p-3 border rounded" />

      <textarea
        placeholder="Message"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        className="w-full p-3 border rounded"
      />

      <button onClick={send} className="bg-black text-white px-4 py-2 rounded">
        Send
      </button>

    </div>
  );
}