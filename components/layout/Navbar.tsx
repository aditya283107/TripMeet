"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);
  const loadUser = useUserStore((state) => state.loadUser);
  const updateAvatar = useUserStore((state) => state.updateAvatar);

  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    loadUser();

    // load avatar if exists
    const avatar = localStorage.getItem("avatar");
    if (avatar && user && !user.avatar) {
      updateAvatar(avatar);
    }
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full px-6 py-4 bg-white/80 backdrop-blur-md dark:bg-gray-950/80 shadow flex items-center justify-between">

      {/* LOGO */}
      <Link href="/" className="text-xl font-bold text-primary dark:text-white">
        TripMeet ✈️
      </Link>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">

        {/* 🌙 THEME */}
        <ThemeToggle />

        {/* 👤 USER */}
        {user ? (
          <div className="relative">

            {/* USER BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 cursor-pointer"
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  className="w-8 h-8 rounded-full object-cover"
                  alt="avatar"
                />
              ) : (
                <span>👤</span>
              )}

              <span className="text-sm text-gray-700 dark:text-gray-300">
                {user.name}
              </span>

              <span className="text-xs">⬇</span>
            </button>

            {/* DROPDOWN */}
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 shadow-lg rounded-xl p-2 z-50">

                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                >
                  Dashboard
                </Link>

                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                >
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                >
                  Logout
                </button>

              </div>
            )}

          </div>
        ) : (
          <>
            <Link
              href="/login"
              className="px-4 py-1 rounded-xl bg-black text-white hover:opacity-90 transition"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="px-4 py-1 rounded-xl bg-black text-white hover:opacity-90 transition"
            >
              Sign Up
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}