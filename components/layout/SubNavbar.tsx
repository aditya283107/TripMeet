"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Tours", href: "/tours" },
  { name: "AI Planner", href: "/planner" },
  { name: "Mystery", href: "/mystery" },
  { name: "Nearby", href: "/nearby" },
  { name: "Local", href: "/local" },
  { name: "Khazana", href: "/khazana" },
  { name: "Marketplace", href: "/discover" },
  { name: "Events", href: "/events" },
  { name: "Deals", href: "/deals" },

  // 🌍 COMMUNITY
  { name: "Circle", href: "/circle" },

  // 📝 BLOG
  { name: "Blog", href: "/blog" },
  { name: "AI Blog", href: "/blog/ai" }, // ✨ NEW

  // 🌐 COMPANY
  { name: "About", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function SubNavbar() {
  const pathname = usePathname();

  return (
    <div className="sticky top-[64px] z-40 w-full bg-gray-100/90 backdrop-blur-md dark:bg-gray-900/90 border-t border-b overflow-x-auto">

      <div className="flex gap-6 px-6 py-3 min-w-max">

        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm whitespace-nowrap transition px-3 py-1 rounded-lg
                ${
                  isActive
                    ? "bg-black text-white"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-600"
                }
              `}
            >
              {link.name}
            </Link>
          );
        })}

      </div>

    </div>
  );
}