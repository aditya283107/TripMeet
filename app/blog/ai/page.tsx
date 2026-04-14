"use client";

import { useState } from "react";
import { useBlogStore } from "@/store/blogStore";

export default function AIBlogPage() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const addBlog = useBlogStore((s) => s.addBlog);

  const generate = async () => {
    if (!topic) {
      alert("Enter topic");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/ai", {
      method: "POST",
      body: JSON.stringify({
        prompt: `
Write a travel blog about ${topic}.

Include:
- Title
- Introduction
- Travel tips
- Conclusion
`,
      }),
    });

    const data = await res.json();
    setResult(data.result);
    setLoading(false);
  };

  const saveBlog = () => {
    addBlog({
      id: Date.now(),
      title: topic,
      content: result,
      category: "AI Generated",
    });

    alert("Blog saved ✅");
  };

  return (
    <div className="p-10 max-w-3xl mx-auto space-y-4">

      <h1 className="text-3xl font-bold">AI Blog Generator ✍️</h1>

      <input
        placeholder="Enter topic (e.g. Goa travel guide)"
        onChange={(e) => setTopic(e.target.value)}
        className="w-full p-3 border rounded"
      />

      <button
        onClick={generate}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Generating..." : "Generate Blog"}
      </button>

      {result && (
        <>
          <div className="p-4 border rounded whitespace-pre-line">
            {result}
          </div>

          <button
            onClick={saveBlog}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save Blog
          </button>
        </>
      )}

    </div>
  );
}