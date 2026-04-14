"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-black text-white p-4">
      <h2 className="text-xl font-bold mb-6">Admin</h2>

      <nav className="flex flex-col gap-4">
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/tours">Tours</Link>
        <Link href="/admin/bookings">Bookings</Link>
        <Link href="/admin/users">Users</Link>
        <Link href="/admin/blogs">Blogs</Link>
      </nav>
    </div>
  );
}