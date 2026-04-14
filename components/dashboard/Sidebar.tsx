import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white dark:bg-gray-900 p-4 hidden md:block">

      <h2 className="text-xl font-bold text-primary dark:text-white">
        Dashboard
      </h2>

      <ul className="mt-6 space-y-3">
        <li><Link href="/dashboard">Overview</Link></li>
        <li><Link href="/dashboard/bookings">My Bookings</Link></li>
        <li><Link href="/dashboard/wishlist">Wishlist</Link></li>
        <li><Link href="/dashboard/history">History</Link></li>
      </ul>

    </div>
  );
}