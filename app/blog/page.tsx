"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

const blogs = [
  {
    id: "1",
    title: "Top 10 Hidden Gems in India",
    desc: "Explore underrated destinations you must visit.",
    image: "/images/blog1.png", // ✅ FIXED
  },
  {
    id: "2",
    title: "How to Plan a Budget Trip",
    desc: "Travel smart without breaking the bank.",
    image: "/images/blog2.png", // ✅ FIXED
  },
  {
    id: "3",
    title: "Best Hill Stations for Summer",
    desc: "Escape the heat with these cool destinations.",
    image: "/images/blog3.png", // ✅ FIXED
  },
];

export default function BlogPage() {
  const [query, setQuery] = useState("");

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background dark:bg-gray-950 px-4 py-20">

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-primary dark:text-white text-center">
        Travel Blog ✈️
      </h1>

      <p className="mt-4 text-center text-gray-600 dark:text-gray-300">
        Tips, guides, and inspiration for your next journey
      </p>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search blogs..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mt-6 w-full max-w-md mx-auto block px-4 py-2 rounded-xl border 
                   dark:bg-gray-800 dark:text-white 
                   focus:outline-none focus:ring-2 focus:ring-accent"
      />

      {/* BLOG GRID */}
      <div className="mt-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {filteredBlogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.id}`}>
            <div className="cursor-pointer bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">

              {/* IMAGE */}
              <div className="relative h-48 w-full">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">
                <h3 className="text-xl font-semibold text-primary dark:text-white">
                  {blog.title}
                </h3>

                <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
                  {blog.desc}
                </p>

                <span className="mt-4 inline-block text-accent font-medium hover:underline">
                  Read More →
                </span>
              </div>

            </div>
          </Link>
        ))}

      </div>

      {/* CTA SECTION */}
      <section className="bg-primary text-white text-center py-16 px-4 mt-16 flex flex-col items-center">
        
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to plan your next trip?
        </h2>

        <p className="mt-3 opacity-80 max-w-xl">
          Let our AI help you create the perfect itinerary for your dream destination.
        </p>

        <div className="mt-6 flex justify-center">
          <Button variant="accent" size="lg">
            Plan My Trip
          </Button>
        </div>

      </section>

    </div>
  );
}