"use client";

import { useParams, useRouter } from "next/navigation";
import { useBlogStore } from "@/store/blogStore";
import Image from "next/image";
import { useEffect } from "react";

// 🧠 DEFAULT BLOGS (same as list page)
const defaultBlogs = [
  {
    id: "1",
    title: "Top 10 Hidden Gems in India",
    content:
      "Discover breathtaking offbeat destinations across India...\n\n1. Ziro Valley\n2. Majuli Island\n3. Tawang\n\nTravel tips:\n- Visit during winter\n- Carry essentials\n\nEnjoy your journey ✈️",
    image: "/images/blog1.png",
    category: "Hidden Places",
  },
  {
    id: "2",
    title: "How to Plan a Budget Trip",
    content:
      "Travel smart without spending too much.\n\nTips:\n- Book early\n- Use public transport\n- Stay in hostels\n\nSave more, travel more 💰",
    image: "/images/blog2.png",
    category: "Budget Tips",
  },
  {
    id: "3",
    title: "Best Hill Stations for Summer",
    content:
      "Escape the heat with these destinations:\n\n- Manali\n- Shimla\n- Darjeeling\n\nPerfect for summer vacations 🌄",
    image: "/images/blog3.png",
    category: "Travel Guides",
  },
];

export default function BlogDetail() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const { blogs, loadBlogs } = useBlogStore();

  useEffect(() => {
    loadBlogs();
  }, []);

  // 🔍 FIND BLOG (DEFAULT + AI)
  const blog =
    defaultBlogs.find((b) => b.id === id) ||
    blogs.find((b) => String(b.id) === id);

  if (!blog) {
    return (
      <div className="p-10 text-center">
        <p className="text-gray-500">Blog not found 😢</p>

        <button
          onClick={() => router.push("/blog")}
          className="mt-4 px-4 py-2 bg-black text-white rounded"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10 max-w-3xl mx-auto space-y-6">

      {/* 🔙 BACK */}
      <button
        onClick={() => router.back()}
        className="text-blue-600 text-sm"
      >
        ← Back
      </button>

      {/* 🖼️ IMAGE */}
      {"image" in blog && blog.image && (
        <div className="relative w-full h-60 rounded-xl overflow-hidden">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* 🏷️ CATEGORY */}
      {"category" in blog && (
        <p className="text-sm text-gray-500">
          {blog.category}
        </p>
      )}

      {/* 🧾 TITLE */}
      <h1 className="text-3xl font-bold">
        {blog.title}
      </h1>

      {/* 📄 CONTENT */}
      <div className="whitespace-pre-line text-gray-700 dark:text-gray-300 leading-relaxed">
        {"content" in blog ? blog.content : ""}
      </div>

      {/* ✨ CTA */}
      <div className="pt-6 border-t">
        <p className="text-center text-gray-500">
          Want a personalized trip plan?
        </p>

        <div className="text-center mt-3">
          <button
            onClick={() => router.push("/planner")}
            className="bg-black text-white px-4 py-2 rounded-xl"
          >
            Plan with AI ✨
          </button>
        </div>
      </div>

    </div>
  );
}