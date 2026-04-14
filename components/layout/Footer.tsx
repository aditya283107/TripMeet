"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 pt-12 pb-6">

      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* LOGO + DESCRIPTION */}
        <div>
          <h2 className="text-xl font-bold text-primary dark:text-white">
            TripMeet
          </h2>
          <p className="mt-3 text-sm leading-relaxed">
            AI-powered travel planning platform helping you explore hidden gems and unforgettable journeys.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-primary dark:text-white">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/tours" className="hover:text-accent transition">
                Tours
              </Link>
            </li>
            <li>
              <Link href="/planner" className="hover:text-accent transition">
                AI Planner
              </Link>
            </li>
            <li>
              <Link href="/discover" className="hover:text-accent transition">
                Discover
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent transition">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-primary dark:text-white">
            Contact
          </h3>

          <p className="mt-3 text-sm">
            Email: support@tripmeet.com
          </p>

          {/* 📞 Phone */}
          <p className="mt-1 text-sm">
            Phone:{" "}
            <a href="tel:+917044660168" className="hover:text-accent">
              +91 7044660168
            </a>
          </p>

          {/* 💬 WhatsApp Button */}
          <div className="mt-4">
            <a
              href="https://wa.me/917044660168"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>

      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-300 dark:border-gray-700 mt-10 pt-6 text-center text-sm">
        © 2026 TripMeet. All rights reserved.
      </div>

    </footer>
  );
}