"use client";

import { useState } from "react";
import { useCircleStore } from "@/store/circleStore";
import { useUserStore } from "@/store/userStore";

export default function CirclePage() {
  const { posts, stories, addPost, likePost, addComment, addStory } =
    useCircleStore();

  const user = useUserStore((s) => s.user);

  const [text, setText] = useState("");
  const [storyText, setStoryText] = useState("");
  const [comment, setComment] = useState("");

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold">TripMeet Circle 🌍</h1>

      {/* STORIES */}
      <div className="flex gap-4 overflow-x-auto">
        {stories.map((s) => (
          <div key={s.id} className="p-3 bg-gray-200 rounded">
            {s.user}: {s.text}
          </div>
        ))}
      </div>

      <input
        placeholder="Add story..."
        value={storyText}
        onChange={(e) => setStoryText(e.target.value)}
        className="w-full p-2 border"
      />

      <button
        onClick={() => {
          addStory({
            id: Date.now(),
            user: user?.name || "Guest",
            text: storyText,
          });
          setStoryText("");
        }}
        className="bg-black text-white px-3 py-1 rounded"
      >
        Add Story
      </button>

      {/* CREATE POST */}
      <textarea
        placeholder="Share your travel experience..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-3 border rounded"
      />

      <button
        onClick={() => {
          addPost({
            id: Date.now(),
            user: user?.name || "Guest",
            content: text,
            likes: 0,
            comments: [],
          });
          setText("");
        }}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Post
      </button>

      {/* POSTS */}
      {posts.map((p) => (
        <div key={p.id} className="border p-4 rounded-xl space-y-2">

          <p className="font-semibold">{p.user}</p>
          <p>{p.content}</p>

          <p>❤️ {p.likes}</p>

          <button
            onClick={() =>
              likePost(p.id, user?.name || "Guest")
            }
            className="text-sm bg-gray-200 px-2 py-1 rounded"
          >
            Like
          </button>

          {/* COMMENTS */}
          <div className="space-y-1">
            {p.comments.map((c, i) => (
              <p key={i}>
                <b>{c.user}:</b> {c.text}
              </p>
            ))}
          </div>

          <input
            placeholder="Add comment"
            onChange={(e) => setComment(e.target.value)}
            className="w-full border p-2"
          />

          <button
            onClick={() => {
              addComment(p.id, {
                user: user?.name || "Guest",
                text: comment,
              });
              setComment("");
            }}
            className="text-sm bg-blue-600 text-white px-2 py-1 rounded"
          >
            Comment
          </button>

        </div>
      ))}

    </div>
  );
}